import React, { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Loader2, Send, Settings, ServerCrash, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  sender: "user" | "bot";
  text: string;
  toolCalls?: ToolCall[];
  toolResults?: ToolResult[];
}

interface ToolCall {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
}

interface ToolResult {
  toolCallId: string;
  result: unknown;
  error?: string;
}

interface ConversationMessage {
  role: "user" | "assistant" | "tool";
  content: string;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
}

const DEFAULT_LLM_URL = "http://localhost:1234/v1/chat/completions";
const DEFAULT_TOOLS_URL = "http://localhost:3001"; // Your hosted tools server

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hello! How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [llmUrl, setLlmUrl] = useState(DEFAULT_LLM_URL);
  const [tempLlmUrl, setTempLlmUrl] = useState(DEFAULT_LLM_URL);
  const [toolsUrl, setToolsUrl] = useState(DEFAULT_TOOLS_URL);
  const [tempToolsUrl, setTempToolsUrl] = useState(DEFAULT_TOOLS_URL);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [safeAreaBottom, setSafeAreaBottom] = useState(0);
  const [systemStatus, setSystemStatus] = useState<
    "loading" | "online" | "error"
  >("loading");
  const [statusMessage, setStatusMessage] = useState(
    "Checking system status..."
  );

  // Check system status
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const healthUrl = new URL("/health", window.location.origin);
        const response = await fetch(healthUrl.toString());
        const data = await response.json();

        if (data.status === "ok") {
          setSystemStatus("online");
          setStatusMessage(
            "This LLM is running on the Acurast Cloud and all data is private."
          );
        } else {
          setSystemStatus("error");
          setStatusMessage(data.message);
        }
      } catch (error) {
        setSystemStatus("error");
        setStatusMessage(
          "Could not connect to server: " + (error as Error).message
        );
      }
    };

    checkStatus();
    // Check status every 30 seconds
    const intervalId = setInterval(checkStatus, 30000);

    return () => clearInterval(intervalId);
  }, []);

  // Set correct viewport height for mobile browsers
  useEffect(() => {
    const setViewportHeight = () => {
      // Get the viewport height and multiply by 1% to get a value for a vh unit
      const vh = window.innerHeight * 0.01;
      // Set the value in the --vh custom property to the root of the document
      document.documentElement.style.setProperty("--vh", `${vh}px`);

      // Force re-render of chat container
      if (chatContainerRef.current) {
        chatContainerRef.current.style.height = `calc(100 * var(--vh))`;
      }
    };

    // Set the height initially
    setViewportHeight();

    // Add event listener for resize and orientation change
    window.addEventListener("resize", setViewportHeight);
    window.addEventListener("orientationchange", setViewportHeight);

    // Check for iOS safe area
    const checkSafeArea = () => {
      // Only run on iOS devices
      const isIOS =
        /iPad|iPhone|iPod/.test(navigator.userAgent) &&
        !(window as unknown as { MSStream: unknown }).MSStream;
      if (isIOS) {
        // Add meta viewport tag with viewport-fit=cover if not present
        let viewportMeta = document.querySelector('meta[name="viewport"]');
        if (!viewportMeta) {
          viewportMeta = document.createElement("meta");
          viewportMeta.setAttribute("name", "viewport");
          document.head.appendChild(viewportMeta);
        }

        const content = viewportMeta.getAttribute("content") || "";
        if (!content.includes("viewport-fit=cover")) {
          viewportMeta.setAttribute(
            "content",
            `${content}, viewport-fit=cover`
          );
        }

        // Set a default safe area bottom padding (can be adjusted)
        setSafeAreaBottom(34); // Common safe area height for iPhone X and newer
      }
    };

    checkSafeArea();

    // Clean up
    return () => {
      window.removeEventListener("resize", setViewportHeight);
      window.removeEventListener("orientationchange", setViewportHeight);
    };
  }, []);

  useEffect(() => {
    const savedUrl = localStorage.getItem("llmUrl");
    if (savedUrl) {
      setLlmUrl(savedUrl);
      setTempLlmUrl(savedUrl);
    }
    const savedToolsUrl = localStorage.getItem("toolsUrl");
    if (savedToolsUrl) {
      setToolsUrl(savedToolsUrl);
      setTempToolsUrl(savedToolsUrl);
    }
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Available tools configuration
  const availableTools = [
    {
      type: "function",
      function: {
        name: "get_weather",
        description: "Get the current weather for a location",
        parameters: {
          type: "object",
          properties: {
            location: {
              type: "string",
              description: "The city and state, e.g. San Francisco, CA",
            },
          },
          required: ["location"],
        },
      },
    },
    {
      type: "function",
      function: {
        name: "search_web",
        description: "Search the web for information",
        parameters: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "The search query",
            },
          },
          required: ["query"],
        },
      },
    },
  ];

  // Execute tool calls against hosted server
  const executeToolCalls = async (
    toolCalls: ToolCall[]
  ): Promise<ToolResult[]> => {
    const results: ToolResult[] = [];

    for (const toolCall of toolCalls) {
      try {
        const response = await fetch(
          `${toolsUrl}/tools/${toolCall.function.name}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              arguments: JSON.parse(toolCall.function.arguments),
              toolCallId: toolCall.id,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Tool call failed: ${response.statusText}`);
        }

        const result = await response.json();
        results.push({
          toolCallId: toolCall.id,
          result: result.data || result,
        });
      } catch (error) {
        console.error(`Error executing tool ${toolCall.function.name}:`, error);
        results.push({
          toolCallId: toolCall.id,
          result: null,
          error: (error as Error).message,
        });
      }
    }

    return results;
  };

  // Build conversation history for LLM
  const buildConversationHistory = (): ConversationMessage[] => {
    const conversationMessages: ConversationMessage[] = [];

    for (const msg of messages) {
      if (msg.sender === "user") {
        conversationMessages.push({
          role: "user",
          content: msg.text,
        });
      } else {
        // Bot message
        const assistantMessage: ConversationMessage = {
          role: "assistant",
          content: msg.text,
        };

        if (msg.toolCalls) {
          assistantMessage.tool_calls = msg.toolCalls;
        }

        conversationMessages.push(assistantMessage);

        // Add tool results if any
        if (msg.toolResults) {
          for (const toolResult of msg.toolResults) {
            conversationMessages.push({
              role: "tool",
              tool_call_id: toolResult.toolCallId,
              content: JSON.stringify(toolResult.result),
            });
          }
        }
      }
    }

    return conversationMessages;
  };

  const handleSaveSettings = () => {
    setLlmUrl(tempLlmUrl);
    setToolsUrl(tempToolsUrl);
    localStorage.setItem("llmUrl", tempLlmUrl);
    localStorage.setItem("toolsUrl", tempToolsUrl);
    setShowSettings(false);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage: Message = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setIsTyping(true);

    try {
      await processLLMResponse(input);
    } catch (error) {
      console.error("Error:", error);
      receiveMessage(
        "Sorry, I encountered an error while processing your request."
      );
    } finally {
      setIsTyping(false);
    }
  };

  const processLLMResponse = async (userInput?: string) => {
    const conversationHistory = buildConversationHistory();

    // If we have a new user input, add it to the conversation
    if (userInput) {
      conversationHistory.push({
        role: "user",
        content: userInput,
      });
    }

    const response = await fetch(llmUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: conversationHistory,
        model: "Qwen2.5-0.5B-Instruct-Q4_K_M.gguf",
        temperature: 0.7,
        stream: true,
        tools: availableTools, // Include available tools
        tool_choice: "auto", // Let the model decide when to use tools
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("LLM Server error:", errorText);
      throw new Error(
        `Failed to get response from LLM Server (${response.status}): ${errorText}`
      );
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error("Failed to create reader");
    }

    let accumulatedMessage = "";
    const accumulatedToolCalls: ToolCall[] = [];
    let currentToolCall: Partial<ToolCall> | null = null;

    setMessages((prev) => [...prev, { sender: "bot", text: "" }]);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = new TextDecoder().decode(value);
      const lines = chunk.split("\n").filter((line) => line.trim() !== "");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const jsonString = line.slice(6);
          if (jsonString === "[DONE]") continue;

          try {
            const jsonData = JSON.parse(jsonString);
            const delta = jsonData.choices[0]?.delta;

            if (delta?.content) {
              accumulatedMessage += delta.content;
              setMessages((prev) => {
                const updatedMessages = [...prev];
                updatedMessages[updatedMessages.length - 1] = {
                  sender: "bot",
                  text: accumulatedMessage,
                };
                return updatedMessages;
              });
            }

            // Handle tool calls
            if (delta?.tool_calls) {
              for (const toolCallDelta of delta.tool_calls) {
                if (toolCallDelta.id) {
                  // Start of a new tool call
                  currentToolCall = {
                    id: toolCallDelta.id,
                    type: "function",
                    function: {
                      name: "",
                      arguments: "",
                    },
                  };
                }

                if (currentToolCall) {
                  if (toolCallDelta.function?.name) {
                    currentToolCall.function!.name +=
                      toolCallDelta.function.name;
                  }

                  if (toolCallDelta.function?.arguments) {
                    currentToolCall.function!.arguments +=
                      toolCallDelta.function.arguments;
                  }

                  // If this seems to be the end of the tool call (you might need to adjust this logic)
                  if (
                    currentToolCall.id &&
                    currentToolCall.function?.name &&
                    toolCallDelta.function?.arguments?.includes("}")
                  ) {
                    accumulatedToolCalls.push(currentToolCall as ToolCall);
                    currentToolCall = null;
                  }
                }
              }
            }

            // Check if this is the end of the response
            if (jsonData.choices[0]?.finish_reason === "tool_calls") {
              // Execute tool calls
              if (accumulatedToolCalls.length > 0) {
                // Update message with tool calls
                setMessages((prev) => {
                  const updatedMessages = [...prev];
                  updatedMessages[updatedMessages.length - 1] = {
                    sender: "bot",
                    text:
                      accumulatedMessage ||
                      "I'll help you with that. Let me use some tools...",
                    toolCalls: accumulatedToolCalls,
                  };
                  return updatedMessages;
                });

                // Execute the tool calls
                const toolResults = await executeToolCalls(
                  accumulatedToolCalls
                );

                // Update message with tool results
                setMessages((prev) => {
                  const updatedMessages = [...prev];
                  updatedMessages[updatedMessages.length - 1] = {
                    ...updatedMessages[updatedMessages.length - 1],
                    toolResults: toolResults,
                  };
                  return updatedMessages;
                });

                // Continue the conversation with tool results
                await processLLMResponse();
              }
              return;
            }
          } catch (e) {
            console.error("Failed to parse JSON:", e);
          }
        }
      }
    }
  };

  const receiveMessage = async (text: string) => {
    setIsTyping(true);
    const words = text.split(" ");
    let message = "";
    setMessages((prev) => [...prev, { sender: "bot", text: "" }]);

    for (const word of words) {
      message += (message ? " " : "") + word;
      await new Promise((resolve) => setTimeout(resolve, 100));
      setMessages((prev) => {
        const updatedMessages = [...prev];
        updatedMessages[updatedMessages.length - 1] = {
          sender: "bot",
          text: message,
        };
        return updatedMessages;
      });
    }

    setIsTyping(false);
  };

  return (
    <div
      ref={chatContainerRef}
      className="flex flex-col w-full bg-white overflow-hidden"
      style={{ height: "calc(100 * var(--vh, 1vh))" }}
    >
      {/* Header - Fixed at top */}
      <div className="border-b border-[#E5E5E5] p-4 flex justify-between items-center sticky top-0 bg-white z-10">
        <h1 className="text-xl font-semibold text-[#303030] border-b-2 border-[#c0e700] inline-block pb-1">
          Acurast Confidential LLM
        </h1>
        <button
          onClick={() => setShowSettings(true)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Settings size={20} className="text-[#303030]" />
        </button>
      </div>

      {/* Status Indicator */}
      <div className="flex justify-center my-2">
        <div
          className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 ${
            systemStatus === "online"
              ? "bg-green-100 text-green-800"
              : systemStatus === "error"
              ? "bg-red-100 text-red-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {systemStatus === "online" ? (
            <Check size={12} className="text-green-600" />
          ) : systemStatus === "error" ? (
            <ServerCrash size={12} className="text-red-600" />
          ) : (
            <Loader2 size={12} className="animate-spin text-gray-600" />
          )}
          <span>{statusMessage}</span>
        </div>
      </div>

      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-md">
            <h2 className="text-lg font-semibold mb-4">Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LLM API URL
                </label>
                <Input
                  value={tempLlmUrl}
                  onChange={(e) => setTempLlmUrl(e.target.value)}
                  placeholder="Enter LLM API URL"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tools Server URL
                </label>
                <Input
                  value={tempToolsUrl}
                  onChange={(e) => setTempToolsUrl(e.target.value)}
                  placeholder="Enter Tools Server URL"
                  className="w-full"
                />
              </div>

              <div>
                <h3 className="block text-sm font-medium text-gray-700 mb-1">
                  About
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  This LLM is deployed on{" "}
                  <a
                    href="https://acurast.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acurast, the decentralised cloud
                  </a>
                  . The code of this app can be audited and all chat data is
                  completely private.
                </p>
                <a
                  href="https://github.com/Acurast/acurast-llm-example"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View on GitHub
                </a>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveSettings}
                  className="px-4 py-2 bg-[#c0e700] hover:bg-[#aad100] rounded-lg transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Messages area - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        <div className="space-y-6">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2.5 max-w-[80%] text-[15px] leading-[1.4] ${
                  msg.sender === "user"
                    ? "bg-[#c0e700] text-[#303030] rounded-[18px] rounded-br-[4px]"
                    : "bg-[#F2F2F2] text-[#303030] rounded-[18px] rounded-bl-[4px]"
                }`}
              >
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="my-0">{children}</p>,
                    pre: ({ children }) => (
                      <pre className="bg-[#2a2a2a] text-white p-2 rounded-md overflow-x-auto">
                        {children}
                      </pre>
                    ),
                    code: ({ children }) => (
                      <code className="bg-[#2a2a2a] text-white px-1 py-0.5 rounded">
                        {children}
                      </code>
                    ),
                  }}
                >
                  {msg.text}
                </ReactMarkdown>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-[#F2F2F2] rounded-[18px] rounded-bl-[4px] p-4">
                <Loader2 className="animate-spin text-[#303030]" size={16} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area - Fixed at bottom */}
      <div
        className="border-t border-[#E5E5E5] sticky bottom-0 bg-white z-10"
        style={{
          paddingTop: "1rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          paddingBottom: `calc(1rem + ${safeAreaBottom}px)`,
        }}
      >
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInput(e.target.value)
            }
            placeholder="Type a message..."
            className="flex-1"
            onKeyDown={(e: React.KeyboardEvent) =>
              e.key === "Enter" && handleSend()
            }
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 bg-[#c0e700] rounded-lg hover:bg-[#aad100] transition-colors"
          >
            <Send size={20} className="text-[#303030]" />
          </button>
        </div>
      </div>
    </div>
  );
}
