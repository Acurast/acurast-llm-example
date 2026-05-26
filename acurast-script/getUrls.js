const processors = [
    {
        "mainAcurastAccount": "5EYddRVDhEYEZJ3XPHiTfmmrJxNjmQ2SA6Jo6uxGsDd5dNxN",
        "deploymentAddress": "5GL3UTHQSqpAG2RHJeH8zxeqRMNe69Ku5zuy5XTahM6t93cT",
        "publicKey": "0x035390de13409b35ab1008af5cc47f41d4eae18d6b2bb1d68c8a99545697fb9505",
        "encryptionPublicKey": "0x0286c4af74c553b65726ceed1cb04edb47dd39e79aee255f5da5d35caa930fa72d",
        "peerID": "12D3KooWSVg3Avwz4aWNnqeccW5wETgVFpV2gqY46TekPkRqXfNf",
        "p2pk": "p2pk679i9A5GLJHLPFpV9gg5eQzpnKnnXL2joVUqDPJhMjV29DFfYpC"
    },
    {
        "mainAcurastAccount": "5CGjsxS2cEJPmbGzrWoPfBfothhL31dhB7vAnGp24T5zpuoG",
        "deploymentAddress": "5EMeXzw68N9wDBJAfnhfjQxmpNjpVjZ8dYha32pgwCqMaCTg",
        "publicKey": "0x038705989b43e818fd835a5b832ae671efce1588ba926e96a26649ad293f0f2f3d",
        "encryptionPublicKey": "0x021f2abdf2edaa933a2b7e88b86c0108e207433c6e2eb9a4823aa25a7e911d5a76",
        "peerID": "12D3KooWFvB3LNkmPWHppeMvhGtpHjRk2APQdetfQf7U7dHgm6v2",
        "p2pk": "p2pk67YNWqHLDgLmQeQ7tWvYWHy1SPn93mwMyvzm9Qx29jH56P2z8DY"
    },
    {
        "mainAcurastAccount": "5CxGTYJJywt7F8xeiLGuTuii1gES4T9wZ7k5vdFcKLKqrbkv",
        "deploymentAddress": "5FQxbXj4yFFDXaFphu763qNjkmFLA6KNSa6E9xNdhDUSem8a",
        "publicKey": "0x03996a5d147f3a1bf0b461b61cb5763d73be63af516cc4c0088af2055d9f884079",
        "encryptionPublicKey": "0x03341993d476a583db3ceea1e1996cd4671483ca0208411aaf94053fbf103cc670",
        "peerID": "12D3KooWK79tuvqcVFAGq2WGSSFM35xjnXohKFrUAktGhXXfzZVg",
        "p2pk": "p2pk67gUMaRg88WWTKyPMM2nS2ReUaAeauhKrGKj67Gr9zCxBsWPrPX"
    },
    {
        "mainAcurastAccount": "5GQD8hwNQ7T6ieJcLT2MRumuh3hn2nEEuQVduFqNzg4RgGGG",
        "deploymentAddress": "5En2iDgtPqnZuG1JcRCGtut2aeBXvXJ2YmP5MzZjEpv17kK5",
        "publicKey": "0x02ed98eab5adc8607d4a9f7b1511bb7dbf1bf5f55bb6aa74e065def0cf45ef291f",
        "peerID": "12D3KooWCKboDussDDdjv5yLuXtahRDuFhvKjQLAGzhB99WkCtg7",
        "p2pk": "p2pk66NoVTgcbCiSaa58YeJ2R5AoZg78E9Gd7TTy4kz9EFiPD9Cz4Lm"
    },
    {
        "mainAcurastAccount": "5FdDEnE8iucFmfpnKT8weTJrfV7PAxb3uhnybznspN1nfSyz",
        "deploymentAddress": "5GLVNtdE2Xqu671XQr4FJRtSdYtRgTrQZ1trcoRdHfL4jkod",
        "publicKey": "0x024dd1fd87db62620ed927c2c5b9fc5609e619414e6cd0a596dfc357a8f6af3252",
        "encryptionPublicKey": "0x03399f556671e235f15feacebc9dd561152ff1d6134e9dcd71c812b14e75d44e71",
        "peerID": "12D3KooWMPQXd3YBSgZAA8jdVcieEtF81mmLAvtv87RLDxHWDgrF",
        "p2pk": "p2pk65ASCcZ8FxkhcznpSzhQzSxZiXeWRDuMe7mGa4WWFbdQUWdJaup"
    },
    {
        "mainAcurastAccount": "5DasW9gHmP4HmNCtKQQeFTNuChMx4wcCJSP9iAydS7JQFxzm",
        "deploymentAddress": "5EySnutHrR9CXvsmznmQpSeohi7k5szfZdNzWv2osDLCs2JU",
        "publicKey": "0x02e5674f909d235edd844689ea6b070660e249f6129373d2485c96592f6b261f79",
        "peerID": "12D3KooWRTgvNm7C8dNwLUYWAiY1zZeeySEY6kavYzimFkoH9Ezb",
        "p2pk": "p2pk66KCC82955cC87HxFNRkq2e7KXoBkgudWAesZ9aTpJWPQyo3Eom"
    },
    {
        "mainAcurastAccount": "5GyefvLA8vGxRUybSMxSheXnkfsT5hRka8in7UzEu5fnaoiE",
        "deploymentAddress": "5DGzymPvUAZG1aezkG13LsDVaQ39B498QwakFZmNyfUiUFMY",
        "publicKey": "0x0324c3c46cde1107a8bcb69952a1d80cfcd865e65c95ffb819c49da05e868ac26c",
        "encryptionPublicKey": "0x02fec76e0032ffbd06db264ed1849b9f229e7cba9f34f9c949e317b8f310668c3c",
        "peerID": "12D3KooWANgtpG1YYXf5s3Xj7hCXV3VF5AMZFFqgfQsz3779PxmJ",
        "p2pk": "p2pk66o6fiRjt37GqKfBbQPX594Af7YJPZSnjH8ipt9LH7FQ8h3EXHg"
    },
    {
        "mainAcurastAccount": "5E1MFXmb2DbqYVGRfk3DYNHVGsWXtXwd5h9x8NAbtE6oA5eQ",
        "deploymentAddress": "5HTPQi1ecJQLcpgvxoHfogDVmxRjwfzMNzD5pvqfNzVPsPXa",
        "publicKey": "0x03f2761630352b29e0937e8d2a00456edf1181e71c70de2cd3776746a07ca7656c",
        "encryptionPublicKey": "0x02004fc00970de9e977bd2f4eca046aaf1898b5175b6cf0ceac273282c7cfd5636",
        "peerID": "12D3KooWPmTxVBoesUNjNHySAgf9PZDKkwsNppaPF6ZQF1hn5gK9",
        "p2pk": "p2pk68MgunNv9TqDSSgrbqZPbzTuRBtwKTTcx1gKdtKbxuPweKZTs3J"
    },
    {
        "mainAcurastAccount": "5Gmwmsy9mKKNgnGoCPTMaRjbLQkn56hXfXvG2oEeA1QCq2aD",
        "deploymentAddress": "5DKNniMZqhqakhHLWmFVykxH9agwGdugQAKMUtFz2m1HFrrV",
        "publicKey": "0x0232ad4b97f1a7af1fdd072ec9ee77608ad5144a1be5c0765632f88c09dc85d473",
        "peerID": "12D3KooWNKDpTLY6Mjq1eaZ3f8ihNxdA2zGNvXNKXiFDwcxbrMsZ",
        "p2pk": "p2pk64xUrt9S16wJohKEte4p5BB2HXZXR23bsnnbNE3UQ9VzXYDrpah"
    },
    {
        "mainAcurastAccount": "5FVzirYqUHF2DuEA6JZWUpNkAVeGpsaFREtUJ9HDhmTP8cDN",
        "deploymentAddress": "5G5HH1eJG3QYaZNQLwbfddZkHejT9qUMyRmEAcfnQWigMJjj",
        "publicKey": "0x03f72eafe993208acfe01e08407af55afb571fcf75f50763115884ff1eefb053d8",
        "encryptionPublicKey": "0x02918213dff9ed6f1ef7db0f293af2a046b8caf437f5e547f6d77db7e63cb2a7c0",
        "peerID": "12D3KooWJ7XPWvikxsbT4n3rrVEufx8fNCdWaBnjEJMiNwyr1euu",
        "p2pk": "p2pk68PmWEmZKm5e1aiAwDCVGQ7HYWQvuKMU3pN6afMf59f7JDFyphY"
    },
    {
        "mainAcurastAccount": "5HVpzmv3WMRnyNfYkbzoAJTJwUm6jmqZ5WxZ8TDaMQvYAE2a",
        "deploymentAddress": "5DjkY3zChmVsgWPquTC26e2LzoyzphNZeMmtzvDfwi3upXGq",
        "publicKey": "0x034b18de6c12b8541d6d4feee0ed7591a63bb4d7c4b47ef9b5a3f2c1e42a7258d0",
        "encryptionPublicKey": "0x03e3ed44ab55bada73bdeedf793086807a3b173f5e0008b663ab5cd41654262b4d",
        "peerID": "12D3KooWPvsyPHZhSSmHVFAQ4vjNDKxfndnj75oKYQoTo3Tepzce",
        "p2pk": "p2pk675ypSTFpYBDudgvDk7mSmZjMfeBfpZbGxhPiigG6z3EHw4zYqM"
    },
    {
        "mainAcurastAccount": "5CaHWNEtniHDviYt3bfFVGe3vGgikK689Q1tMnQXayFo5m2k",
        "deploymentAddress": "5CLdPVRzW5m6J18ZhZLvneD61dht2RfuHqD5Vy5coF6mLV4E",
        "publicKey": "0x02b4ba1d9589dbc0ed93c60c51b738711ee9803f4f6701d561140d41bd197919cc",
        "encryptionPublicKey": "0x023d5b6df14f120d87f79cd6a0171c355b868fcf376b30fa6783c04b1d8a7e5c43",
        "peerID": "12D3KooWH9HXmis96ytHShxGrWAZ6iMdiTMDNuP3g72hTra4P7uk",
        "p2pk": "p2pk65wkpFrEaPMGyHVzFhqzMU2RF8Rxe5p97S8MBVKdyvEHvbG7mMs"
    },
    {
        "mainAcurastAccount": "5Dar2EM1hAdaNLTVwjfnqtBepdLV9wKHDubnTdkgezZJvTtK",
        "deploymentAddress": "5F1c5wznLUdDi4H1uJhcfghq3RJuVkXMEMF2Gv2o5Jg9iWAC",
        "publicKey": "0x0391098a68ec7275450a7c7ef6e370cdb23ad7428e70ef3c80a1dae6c285586d5f",
        "peerID": "12D3KooWHdLEZwHtVzXAQykqT5opJqZHxMyZX6tsVWJMFguWvUcJ",
        "p2pk": "p2pk67cnLyxThVinnfzfxDKTK8eMFn3HB8gGGGR7Csps2UY4ajQJpPW"
    },
    {
        "mainAcurastAccount": "5FMZ739Ue2M3VA3aBZZpDBteNiiokRb8u2VDYrRsom5Yecqk",
        "deploymentAddress": "5DD2aQpiyvpF8bgNAvV3XexyAryYspNQ7uaWQXB9C7V8XDfe",
        "publicKey": "0x03fce960156aaf0ffe7edde2e492c52f5b2c14095b6b49788a62ba97fae7fc5c7c",
        "encryptionPublicKey": "0x020f6ed7788fbda0514bc1181113adf84e10710ea01e5b494afef420d86274bffa",
        "peerID": "12D3KooWR2AZJM7SqKKBZLyK3xqitWUiHx2vwEj1fMJZYRADeACh",
        "p2pk": "p2pk68SHrJmwvNjzcfrcPsQpyzjuJpsUmZ86yaCM99WwCtMnFC3uNfM"
    },
    {
        "mainAcurastAccount": "5GzGhxAbWHTJqPnsZVEeG7zJ752qDA8svy3JCc9ppZHRFHVG",
        "deploymentAddress": "5H4LCHw7Uce9E9iZGs19PBBQhzzZh8RttiCNyMqxtU2ktuwb",
        "publicKey": "0x035a927bec4c5ed80187d1366e480bce98f0ce66309848020253a9f0e5a861d65a",
        "encryptionPublicKey": "0x03ef111033e1dda896e6e94ff9b39773def364295f955679f87efd7f8b26ac8985",
        "peerID": "12D3KooWH8YCJfyNADPnwYKokTSVdMWerAUhjK275fcRmNRGJYRf",
        "p2pk": "p2pk67Co7EkioxM4hUM1KUAjG3JndsTRuLetwochKLkKzb6JiQ3oxGw"
    },
    {
        "mainAcurastAccount": "5FCCKZduceSBL5QB2Dzzwu2ibjybkqThB1TG9mFs8bdg917d",
        "deploymentAddress": "5Dqa1JZdLNhLuxRz2Sk9Ctjw51aSsCjToZNhcyDSz3N1iP34",
        "publicKey": "0x020e720291c9bff2f7be745c6323c423e1987670678dc094add998fe28f98593b4",
        "encryptionPublicKey": "0x03eebb6b83f045c238d4de686f617398185cd82e25b587368ea2281e7b1bd8d9d3",
        "peerID": "12D3KooWDZxfA7eMHjtCPiHqTe9xx4hngcYYjY4UjW2rkW6XUDYE",
        "p2pk": "p2pk64gXNdLfXV7a39wNjQVXo3VRV8sEYy2cPtF9zsbrLxdSsAydxvB"
    },
    {
        "mainAcurastAccount": "5DPJtcsGPAkD36zDeT66Wcxea5Vc9y8ZoQ3sj9aNXp4LrDYq",
        "deploymentAddress": "5G2xThQFQ5T9dyHaCsCvjUk2CvCxSRVJZ23Z8YSoPbUwYQAP",
        "publicKey": "0x03e12ef6ef49b6b0412a2696e875ac6da642f821611f71bb3c20a6b64766936118",
        "encryptionPublicKey": "0x036fa03c9ecd353ebc36ec15cd6ea8c0a46bbbef2441ef4d0a5dd5d476b6141155",
        "peerID": "12D3KooWGxXZbXz6mbpi9g5GBSrVWPoTWXZxVgZ7B1GZZ8uL2uSF",
        "p2pk": "p2pk68E5a8rsUhju6ZV2ZrDsQNUtAaQfPio2Y7ja24MhLMGUwVoS2yr"
    },
    {
        "mainAcurastAccount": "5DR7TSNi5DZXrXCEWu25b34EEEUPFDd6A6paJ9jAoZyESfBm",
        "deploymentAddress": "5CrrbFzY2swhCTx8aJ6BiaAsNS6GqMRkLkkWZn3wnXAu94Gt",
        "publicKey": "0x02b1cadc0ed2cd12214b00c782ec27b126c1231424a6dad6e6756b49bc25a2b7b4",
        "encryptionPublicKey": "0x02c94c08d6f83c8213302ef894848b72fdf615d330e0caaad9107115d5014d4e68",
        "peerID": "12D3KooWLfzEaSyX8nsVd5mEuebfkWC1PSRqp1j7Eph6yZ5rWxDF",
        "p2pk": "p2pk65vTrZYyuH5FkGcCEVFueZR2x7R7N7dD6hmLbYF6czufRu2fKAR"
    },
    {
        "mainAcurastAccount": "5Gu2LwRAYpQQmuygeDcsmwPAvg3C87VHFn4uMUmdxoQKhqrT",
        "deploymentAddress": "5CMkiEatQf3CiP1dbPdVbD6u3mZ7P5U7QhwtLQdZ8yrqApMa",
        "publicKey": "0x029aee32cee5f4c447f7e020ac3fff4709a256772966f6b2d82170484cd00a4e09",
        "encryptionPublicKey": "0x030e885616be11e2b3e38c8e0214a20bbce73cba33bb5a2c836546bda0c7641553",
        "peerID": "12D3KooWHnW76RVZtuL669PnrRrMGzWsXgjb9tYNPRHJBDk65MK1",
        "p2pk": "p2pk65kPsqVFQ61SGVusYhgHWzrALK4eNaqezTgoPS4jqZ72hXvUHKU"
    },
    {
        "mainAcurastAccount": "5CA81ebkUtPdaufZK1CG4vBzfrW92BqwRPXbqo6ckjASY7xN",
        "deploymentAddress": "5HfxdrstTJL6PAQ2eMc864LXA3aJtRo8PuzbGtf6UEME4fNm",
        "publicKey": "0x0250fba74ff7b8ee850ed6f6f9ca29f5d1417266a01de55e7142328a822701422d",
        "encryptionPublicKey": "0x036b91daf7d988ba82bc6e6778b235ab345c5b443602b6960149350b350f492aa3",
        "peerID": "12D3KooWSJLbtZZKw38HeFJiFWaLPpmY1kNZCuSgKtqx6dxLs8Pa",
        "p2pk": "p2pk65BpzKon4Ap2aFqLbpQ6JEcNoCQyEphYqDm3nQcfk7kXqJUFuCb"
    },
    {
        "mainAcurastAccount": "5E279AWNqCpmCfgJpHX5TGWS9sMrt8RMHZqiE5Ey2Za9eSqC",
        "deploymentAddress": "5FNRQBZFqVxppg82rB7h9ywVRdQjQ82r8foz7F2qcNDTPTWY",
        "publicKey": "0x03a701633f52f1e8959cd3cb6e5888fba424bc3c817085bb983c8d8a40369d5890",
        "encryptionPublicKey": "0x027758916e646dcef802082e9120279368343381c1ab96a9cbc68e10ec6f11f9e3",
        "peerID": "12D3KooWL9akweZ5CnzjzEr4jKqYTuonTsAraMFJy8x1P9imvCB3",
        "p2pk": "p2pk67nTVWMxB3bKaSm8Yvhd6KEgS15RR5ehBWcJg84qmKTysGhR46G"
    },
    {
        "mainAcurastAccount": "5FHMqgi5n7hdsbybfmET4C4kXYj47vYr4T2MKmPqK46idoVV",
        "deploymentAddress": "5HpifxawHhyxhz9W6iGZoRd2yYYrudxGhi3YZgLBT2twyVsK",
        "publicKey": "0x0319a5cc86abcdb2bc1a8cedbc61f6bf2e2279c6a35ddcace4c144535acc3c443f",
        "encryptionPublicKey": "0x029d73e81d7c68adc5181573a6716d1f763ec2684dac8a3a64c1e636c6f2a37a4c",
        "peerID": "12D3KooWQ9M9NZHEjApS2LeDpBMWEu239XGHdXnns4kvSnADyvZo",
        "p2pk": "p2pk66iChRk9BpQnpXQfU6Pt2YcoyTiDcnyDPHtCYFaocqGZBvrAaZp"
    },
    {
        "mainAcurastAccount": "5DoY9Ucp1U3TQ6oVXZb8D229CEyAyJTRwXi9AeuEmn52VncC",
        "deploymentAddress": "5DkfhYQf4g1oJpCopf529Bfphp8394Dpnd5kpCTNgLRX7PqZ",
        "publicKey": "0x02837d1ec850dc383b0fea562497fca6644ad5edc44036c2d838426655bcf84452",
        "peerID": "12D3KooWLq2sPwfqGpEhAP2MXTf3GUAjxNUqutg7oMarXq4ZAxrj",
        "p2pk": "p2pk65a56BoAtMFH5utnND5mEX7soBAbwZBYRARLsthWJHhNFrJ5X2P"
    },
    {
        "mainAcurastAccount": "5Hct1dQ89MGAzXKUumVJPCgnpuYhCH69GCQXXyJtfam3LkiC",
        "deploymentAddress": "5GPqRiYnbPCFHxj8x87cxoKZU3QA9RkuokyAdjL37VJj7zNk",
        "publicKey": "0x035595afc05ecdfe5957a124589014bbef9ec3e6fd8f375f3d8387b9856eed6218",
        "peerID": "12D3KooW9xP9XrcS37Md29ce6qWfgyyJuFqPRebBWSRtmAUFkiZ7",
        "p2pk": "p2pk67Abi7N5Twc6BTxRSoEDbxNerjsQ7siautQEikFhGBxAPd9fES1"
    },
    {
        "mainAcurastAccount": "5EZT7MtbX8AwAQZs7fuewQkVSoEVhDRV3smdwkgN1YkHhxFw",
        "deploymentAddress": "5ETNcYH8U5Gmtkoi2EdXzYSFjALjh7JWTgYTbTj31o8ydugf",
        "publicKey": "0x03400ab4b562ca0063e4259f0468186fe00ffb3d225cf4694b44c4834557eaf626",
        "encryptionPublicKey": "0x0248210954216a7f235e72dbc72c98f9e8fb5c6fd0e0707fae526351f73b4ac1be",
        "peerID": "12D3KooWEdmNTQWWXrbN8bk44yoqJzbBpp7dFX9cNp71iGSD6vHP",
        "p2pk": "p2pk6717Rd1WhRWDobiGTNnPoaaueqY4bKemU3nypLJzknbw5m3r8PS"
    },
    {
        "mainAcurastAccount": "5CiYubsoW5NaTwWos78rAJkMxEgKTM5bgLQwZydgauKkVZyW",
        "deploymentAddress": "5GZBu4qvSTwwsiiikRTBMDTxiWyGHrTwrM9vSMHiB7GtLqnA",
        "publicKey": "0x02ee32d006c048cad72a256ab77d2942542ad3c0b9e11d60c2c7e3492bacd899d2",
        "encryptionPublicKey": "0x03f2257097fbc0943fd958cce1a7d7ade0d7bc777aab78d2ab84ff19341d9521e5",
        "peerID": "12D3KooWAJUgpZdYCMnkfiBzKjTVHAcYzA6pzPhWnSkp62mMsoeG",
        "p2pk": "p2pk66P4r6HDEBxma7w1fEzXX2Dt5zZptNwoHnvKxwUc4WvXbceXp24"
    },
    {
        "mainAcurastAccount": "5EZgd4si7xwz9NSKafciWqx1yNbnEDUaPFKY1eg8FbnDC7ny",
        "deploymentAddress": "5HBR5JvdZhsNbfW3HoUqyUjVie7DAqbEatNVMajeX4cbshf3",
        "publicKey": "0x02ddd998a88806ec89642daa5dcc4bffa366f4fa4e48410f02c5ec5f94b0b9d7e4",
        "encryptionPublicKey": "0x0256e8f0c650232b0f4e63bf7d39681784eaef5b93acf4925137dfd424bb6151ad",
        "peerID": "12D3KooWPVF4zH4fAT5KfDdwDiFFQTUGdJt8AMQmhRui5e38Rm7p",
        "p2pk": "p2pk66FsFG8qCHK1vh6dmGmxwwBomSvfj7ShPsy4H6UtHtWCXSPxfCF"
    },
    {
        "mainAcurastAccount": "5CGc21yrKCKn6xCWzH2f1PrcrqwZ6Dm9HoFaDqvXvwvKhd1F",
        "deploymentAddress": "5DCGsgfQr2zzmGfYRYuMECwNoKhf9D6QCg7N83wbTNe1pYh2",
        "publicKey": "0x03c67e8b4b09673a9af7313e06a094d8d41f58fa30a0c8d28e6f981abf0fafb073",
        "encryptionPublicKey": "0x03309750fe3b7425112069158a4dd7db9835e82ec029848b4fde467bc148e3aaa4",
        "peerID": "12D3KooW9ricGgo6KnXpsaFMdQbAx6B7UmiQdqg7TLnpKxhFkjSg",
        "p2pk": "p2pk682KqK8zLdsDf4J2CA3d79QmRPS8HfunW3751VjHi2AkZEyPk73"
    },
    {
        "mainAcurastAccount": "5FzTd2kjvfZSUYfh2nH773vCQZFANuoYqTWXctwCBNiMqVq3",
        "deploymentAddress": "5EuzFktUUrbqqchPxtzVY3b9bmAx1N132QBwdWJY2NgDcxKX",
        "publicKey": "0x023bada97c0710fbf78052b1e042f60ecd40dcf1862fc24466dd42e88bef15cd42",
        "encryptionPublicKey": "0x0230bb572fd7346096440f2eb666544763561fd833c34e8bfc6610ff19c676c8c4",
        "peerID": "12D3KooWBWoRrhxApdeW2pSJ59QNSMUbk5Y4BZCaTpbKntuP2243",
        "p2pk": "p2pk652Sno3BsBwHGkybqCi3bMGeDtZXFVQRT2TNTJ9MGLUgbzA28UU"
    },
    {
        "mainAcurastAccount": "5D5fqRKd2vLzWKVWHtMoBV39Fpq9dFQqLauQibf8ZVU9dehw",
        "deploymentAddress": "5DvxFkLxZwvSmQqiLv4TJWXmZmHmV57ujJumcxcRZ5ZorMR4",
        "publicKey": "0x03ba700d6156533b2b8d4f4add3ad7e2501a31bcb8a753de68865689389a3acb63",
        "encryptionPublicKey": "0x0255b0f3d106ebb732a656f902eccf93f789b21e5439b689432efb1282dfe8fbf8",
        "peerID": "12D3KooWKv9PuwtgZexwE6CtjCvjx9wBxnJzBM9gWCuHjqYoKsia",
        "p2pk": "p2pk67w1s4Ru2QaXpkmCjAsKbgfebXJzo7e1pRQLt4QQUAbEEQPTwYm"
    },
    {
        "mainAcurastAccount": "5GgpMAw1bVjrrshuGpFKfZXCzViSRcaBu8XguzFFTN2Y9mjF",
        "deploymentAddress": "5GdRVLjPxepmXq5DQ9ZHDemeS6S9dejAGZ5VV7Z2F7ZdfKkZ",
        "publicKey": "0x03c34db83b4f27539fe655a21f210f95c27643bd1254413f4bd5a03b408415e005",
        "encryptionPublicKey": "0x02474b0504846eb74cf921ce7e287d1636132f4ef5ee46e5323fa14a8e92aa582f",
        "peerID": "12D3KooWAqx6C7qYhMBvrr5bDgZ4Vwexx1S9nqVFFSqs1AiyHHTf",
        "p2pk": "p2pk67zvLA9HoHBh8o7CNXLrJkqfuYxsLxY3Gzknv2FYs2hKe5vhG6U"
    },
    {
        "mainAcurastAccount": "5Cw4BFghMpvjZs6PnA3vqtF53ynXL2nxymWhebYSs8MV2QZ9",
        "deploymentAddress": "5FFhwAwQgeLrbmRnT9Jzvn2xv1JHftUZ98cSssytUMbyXyg2",
        "publicKey": "0x02d0bb3f5bcec31de9efe68a2ab0c91843cda45df93cd2cb172901cf8215f963c2",
        "encryptionPublicKey": "0x02ef9d9b02fd74373ebcb7ea84fa2f59523d2381e9e72fa32d7c58b9894e2c82bf",
        "peerID": "12D3KooWKG6AabcJJah6Fivf9W2GmzkgMBgKwuvLWgCQ6Tty4qrc",
        "p2pk": "p2pk66A69i1nePWtFDssHAZJ7a6N9KyKvbhFDkfbt6JY1kH3HxB41cu"
    },
    {
        "mainAcurastAccount": "5FtkXwHaCaj6rHSUxo8pZCDs8YQFu3NkMQHC4ayzrpRuSAbR",
        "deploymentAddress": "5DSSKAsXtvPJKA7NxHcsNZeAtkLL4vWAnBi7Uu1RPa3jc4Ft",
        "publicKey": "0x0238838c96043756c9e5b6a6256b1f5210924256c38099300b2c4e1ea5570c6595",
        "encryptionPublicKey": "0x03a64eca9b64b6df90deb9e76ac2c24c635ab9c4f243cd6b65cd34a21dd4e14001",
        "peerID": "12D3KooWLiUh36JJ8uRELdp6pbqRp9Jo5So5SBFtSNmNqp4bozSJ",
        "p2pk": "p2pk6513xUr9WJAQBRP17jmv9gKs2c2vDWsQCsP6TE7YmFeUxkn4ma7"
    },
    {
        "mainAcurastAccount": "5Dqn35bCbhWiqj83VX6ocYgsCWQHpwT3MGJEAF9th6EwSewL",
        "deploymentAddress": "5FL5wCWnqMP64Z7iwJStj4GzKv56PvLqxe3swzXprg3Lvpok",
        "publicKey": "0x02e1175c6b0c301b104e3f959ba7d26336d0c215ded9eac3c209696cfbe231b180",
        "peerID": "12D3KooWSzX1zkuuAnMr3EnSx6g8gEnrNRRf1dSwfusoZqERTJZm",
        "p2pk": "p2pk66HJ3JeEetNvxoQvQ8CmicMNWSqjqy6M92FmdnHcFGXRFhEeWNP"
    },
    {
        "mainAcurastAccount": "5EJy7eGj7X4a3k5quTnj4mzVU9og4j9TprWqe2GV6mfqy8Fb",
        "deploymentAddress": "5EFze6xDCsgPutYWEg73UaraHww1XEs8Udndj64uEZFXnxB1",
        "publicKey": "0x03f02ebdee25c6e747f062a01706e7497606a1b2e088074750c47eadc5673e1edd",
        "peerID": "12D3KooWCiiBKZ8qieMWN2R3DPSsPjENbmFVTUxnoXBd6YruY5AU",
        "p2pk": "p2pk68Lghq6PAR3puYcSGvCC1aNCDa7Hks15P1pFfNmePPkAbXoVxdD"
    },
    {
        "mainAcurastAccount": "5FVUe8HGnLjBnxYvZh9LuARwfe3CAiaRw6y43YAc7B928TUt",
        "deploymentAddress": "5DkF3p7Vwwh21mjYkH1DiXfxgPkwgVwsyMVYhaNAAyTC4Vue",
        "publicKey": "0x036bdb415481a1577d941c52499151dd5960e8dbba4afa5a5540c62269dc6ba375",
        "encryptionPublicKey": "0x033fe671e7df15f7e54ab7feb9d9bbac6f923fe6e32d2778209097a7fd9b39fe07",
        "peerID": "12D3KooWNmuPL14tjWyr3k8ToRQxx2HB3Y8VqMDTpqTTtKvSyyxn",
        "p2pk": "p2pk67LQcRneRgRdkZ6PR17TpksU4CPWKJkUwMB7eSHhwiwWKTibFfJ"
    },
    {
        "mainAcurastAccount": "5CBeRekXmU4ZQ11HaDa1ymLT834RRwYSRfyJVGfkNGLY4v85",
        "deploymentAddress": "5FnizV15FBjuPcJTBK6guxzxMEe9GGB61fVjcZTXWGXsAkWf",
        "publicKey": "0x029daa622c44507f440672e05e3dfdd92f9275be783754065218ab61397a6d97e9",
        "encryptionPublicKey": "0x03ecd62b8af0e96ed5948c7d24ac8e21a5a5189b1670d395cdb33624441f1daf12",
        "peerID": "12D3KooWFqEb3Fjuw8ahpv22KtCAMxHbikc7MUvZ6XD6MKRt3MVx",
        "p2pk": "p2pk65mbjyLB6qXweFER9sWMoXiTCNTUMsndUZhY8sw68ToEUSqLyH9"
    },
    {
        "mainAcurastAccount": "5F2bsffkAxvJRmsCsyE1t5hSEMUpVGzPcXVbztygTAGoHnoZ",
        "deploymentAddress": "5CE1xwzQm8uzepcuWJLDM5JFwNys2M4iWPSBA4Tz93A39cpk",
        "publicKey": "0x023c34d94008eeb38a9482494f8ad529fd86e38b9a4cad22d60c9beed8e38650ca",
        "encryptionPublicKey": "0x0210cb085fbb7710a7b890ed4b37a72e8c06956043ac24d2ddc8bf505f5c1ec55f",
        "peerID": "12D3KooWCAQHnUENCJ8Z1LDf4bvBPVD4SJASuaF2pmsEGPYFRdid",
        "p2pk": "p2pk652gH9iZTbtNrB9p7RWTNCGhUXrb5iE8ZrCF2YJDNvcC7sYeozu"
    },
    {
        "mainAcurastAccount": "5EoJr9RQf28bFWVy59Lj2tngUfyeZkstA1atnbz9EG5hmWNw",
        "deploymentAddress": "5CaP2NdspApyqiVDo6P4MaRB8saSWhSEGxwajY3PnxJ5yGkS",
        "publicKey": "0x02591e91b5f4b9bfd0ad8bac5a4509afa60f2673ab83446cc11f98e3b4782ad08b",
        "encryptionPublicKey": "0x02a07365e698bbd3df06f1528cd26d358a511ba3ce73a22848d9538adb56ba78bd",
        "peerID": "12D3KooWDZ6EW9gXYQmhP9ChpuPkpWzaAS294oHqsinRLyS5gj3K",
        "p2pk": "p2pk65FQpeVShjZiHRPycmiXi2GSdHYQDaZAepNJHdnNDE9WKpDM1hf"
    },
    {
        "mainAcurastAccount": "5FxytKdUgQe4RKSwqCoCbJnkkWQisXTADr3sGmPxHeewrCz2",
        "deploymentAddress": "5HfLPoYFYzNN9L4vnnkSLNDkYoBN4kLjdKXZ7tXaUWPikyhh",
        "publicKey": "0x02eb742366ad7e5ad2448068019608ae9e71e2e5d971645f9708e6887bd5e49d22",
        "encryptionPublicKey": "0x0260455e938f1f0bbf5c2bb48fbaa16b37dc3a640980cf2f3a91b1265b1f13f00e",
        "peerID": "12D3KooWESDsw6VZKtf7LQiQhzFvY5SQjo8jPLt3Xy2gfFu7ZdZ7",
        "p2pk": "p2pk66MrjYsy5bp6uUada7eofe3CXnTVnZXWH5aneuAwQYxUBmQt1RJ"
    },
    {
        "mainAcurastAccount": "5Cu8ssZkokBpp1wkpEfVEBDx9h866mkGNJLG3LwsimxmBu4C",
        "deploymentAddress": "5GaR3USJzh2kR66ymdNBrxzXVRG4RSipzbE1L2AYRdWKHQaC",
        "publicKey": "0x021d3c0302cb0d497a703373841628d937b22a2027931e37a6e3911908b0dd049b",
        "encryptionPublicKey": "0x02d47f9fe1f4bec611460e57042482e1ea4c82e6b1621608bccea700aea2021739",
        "peerID": "12D3KooWMBS5PmrseMDrsaESptcnmMEKoCjrfLt77tNm5Mr6eDS4",
        "p2pk": "p2pk64o397GrdEETF8MdnyRMxgX1dyvpEWBMYNE5rF55m2NwkyGfFua"
    },
    {
        "mainAcurastAccount": "5Dc4AzE8MmGEosKbs3STkPkrkXQw13e1vvw15Dj2wX9R1A7Q",
        "deploymentAddress": "5Dfua4HB29Gmfw7vxLECh8J5zAUtQNR6pZQVXjtkyxA1bgiM",
        "publicKey": "0x03f8d5a84034f60171301d2c480745b50d7eabb763def394a67cd37e57191667a9",
        "peerID": "12D3KooWQhD291RQC5X3JahxK1aqBkY15B4AmsCnesUfCC8TtreU",
        "p2pk": "p2pk68QVi4kFQ5t9McfrJzh8cppSx7t4cpkLfsMCbtn1AvGt5H6EYiQ"
    },
    {
        "mainAcurastAccount": "5FwcBracFvX7FLmG2DcurZdZhTjdd9brV8K8KWGW1syb9N2m",
        "deploymentAddress": "5DTQZspej4FT6qPaCXmnJn9oCFL2ymmjj9ov3JPCNBTsGBmE",
        "publicKey": "0x02a335893ce2fbe3dd542ff1e705f2be4efaf3205527d69b7d3a4e76ef4779e283",
        "encryptionPublicKey": "0x032f9460dec97e39764370652adabc8d51f0fd6666addae61a684d5fd9ae1ba42f",
        "peerID": "12D3KooWBzmMzvjH1VDKg5L3LUk7wJkyBHxRonNYD1xtoccnVNuf",
        "p2pk": "p2pk65p3LwZmYruioUQoD1eFKCytWEb2y3uayiY8pUzWGj8EFVRWK6s"
    },
    {
        "mainAcurastAccount": "5F5MU8Kaa6ucwnyJsdQ6MVdcvapf9Cq2qem688vS731WzM5v",
        "deploymentAddress": "5C8ju7XscU9GouUs5uLMrn1WmqTRaV65ppDPjuhm8rD3g9FU",
        "publicKey": "0x02bcae1176089824eeb44d4d3e374541131d6473887d312792bf46fd581755dd1d",
        "encryptionPublicKey": "0x031e5f7b523e6e811e3f676e9c9db84a0416160eb7861715f3753ce3b8c798bd53",
        "peerID": "12D3KooWCcktq358KBZkqwYcJWUJ9v4vfxHszoA75tpEmejUFTnr",
        "p2pk": "p2pk661FxnxaLKn7WNz5PUbcCRdTyCsmW41cP5CSj6UzBjfrkYWQDnm"
    },
    {
        "mainAcurastAccount": "5DRASjUbCzY2ApzapKjZsAzSJAgZiGPYKRA9RJPK9rqFyK84",
        "deploymentAddress": "5Fw4x1jYTvcwyrbRGVT4DxyLXiuvUTBgBBeqZraXqVVM6NCm",
        "publicKey": "0x03c6ce29634ff50f089ee4eec0599a25ecd24c8d7bcbe72917ba2bf8883b7ef201",
        "encryptionPublicKey": "0x0236e2413cc88641a1ad0d0560e3cb7863bbb087cef9f689a8fd59daa846f63413",
        "peerID": "12D3KooWJCzjb8D3MoJwhQ3NjYFDdFA4uWz3smrQsVKntTEc7gb3",
        "p2pk": "p2pk682Tn5YBnihhruhFYNn9J1KuF9KknQzmybTVeKmTPv1iwmk3GHT"
    },
    {
        "mainAcurastAccount": "5EFZiYhp5tmdfdJc1fnYsM1foe76kGa1LvEhnFFFb7q9WDrB",
        "deploymentAddress": "5Exj34Q2EHJKD4GhrPXi9i9DA4ytzthENAK7ajM8m5Atqv5E",
        "publicKey": "0x02a22580e632a61846591b21c2ce60b7df3e1a0cf035d763f2fbcbc01bea5e050c",
        "encryptionPublicKey": "0x029d13e7270f44a62a39d02da2e436ff7caaed26f7f4f5677a1a20469a9436a0a9",
        "peerID": "12D3KooWBotVVvTKkyP8J3wZ38paubUrj2MpLS32rq7RNKNUHhE9",
        "p2pk": "p2pk65oaCdDKsLhGKUCn1Cud6bWZgSrDeEkXDUY1sPhhEjdw2tadbou"
    },
    {
        "mainAcurastAccount": "5HJT3RyUUAFRjKju699oxxTVVBRg83vvog7RkqMYqPVXmVCs",
        "deploymentAddress": "5HqmtCZV4NrtADoQQ64MnFaZbbiJPXnfGpsxxBBUETmcbRHP",
        "publicKey": "0x03391f0a25b918041af91a1869587da6da741460b4e37226eb901dd2d27f81472c",
        "encryptionPublicKey": "0x0267cf672da3b64152609af4ea854ab1bddd09d51baa550a35a3343e7a3ab981f6",
        "peerID": "12D3KooW9we2g5Ggp9pzfCxxJwqd8jhKQhU6U8N9zB9ynUFceNKs",
        "p2pk": "p2pk66x4eaAvJXUwyNTnYMyS299LpcuSwqzWV6KzKqWpqKdiqa9nDbV"
    },
    {
        "mainAcurastAccount": "5DvFSY5fFnoAQ5KwDkhwhcCb6mNPwWMEGa4SVQunELhxGss2",
        "deploymentAddress": "5HCQmbzQyZCg1oW5Nr8DStKGiUoy3CoTkYjtSUKHc5pNfPyi",
        "publicKey": "0x02eb316fec9203e9d5d085997f6931106470f75d14acde358e236294a38e82a3be",
        "encryptionPublicKey": "0x02e3ce4514e911bb0bc397c4c196d7500ed11bd99c99750647b4af18cb946bab65",
        "peerID": "12D3KooWR4XWGTV3s6wptx7sM1SdM8GFG2jdChadu3ZyX9g4JrQE",
        "p2pk": "p2pk66Mk5Y24bu5t5ZGYeNySyCPrHUfmNAvXazjRwtV68x8Yk8sdi4f"
    },
    {
        "mainAcurastAccount": "5Fg6vas8Wn4MDMbArJijg2j77Rfmr21EwdVSsp5M6uQz9PrR",
        "deploymentAddress": "5FGqyWQCQ3oQwwab6oW8QejzAcFQSBUM8GUkQjWoNywXqv4r",
        "publicKey": "0x038fb2b97e037bc7831eade230836b263f7203eb2dc2515cb01ed43abd3f4a18ed",
        "encryptionPublicKey": "0x02223d1e9b98531270880f2cc170c9e7bdf36ff9fef10e3d4817917d4526f1fdc5",
        "peerID": "12D3KooWAGxm89WT6VktMLuXsD1tiAzJAfDy8obnZK9QtZfN7Xfa",
        "p2pk": "p2pk67cC92SKKKDb7DKau1vFMzCdshPTogfRbCCFsLor8rqcoF6STmF"
    },
    {
        "mainAcurastAccount": "5FYP3CwSafDnq6Fp7e7a13hBMvJ19BzgQjvitGhogjj3yUXY",
        "deploymentAddress": "5CdCeF2UR2bYWHgFkrXyzWB5f7ADSmHkdpK9YPNG2qCyUKyh",
        "publicKey": "0x03fff32b21a07fa7c1675711bebc8010399fbccdce262beff7aea7492147ddcdf4",
        "encryptionPublicKey": "0x02c68f4010c662eec2fa5d8e2a3d1a94d028cfcfdb60bda06578f1b307a6082093",
        "peerID": "12D3KooWRN46radBY4PXdRvqTuiQU8ZCMGWJWHNAT5kXu7HgD66Z",
        "p2pk": "p2pk68TdTaY8x2HVVQxAxoDKFN9nTbjUZcahmFDyAbKJBo1rgpPc4uf"
    },
    {
        "mainAcurastAccount": "5Eh7L6HyBphrQuUrbXoCJ6ysNKTB4fv5UR9PaFGRNgE26ovm",
        "deploymentAddress": "5F3QgLW2PFZV5RpQ5fL6F6VnN7bKp82xFdx1RVBq8Ba6qDRn",
        "publicKey": "0x02ae6eef9baf4046f20b65b8c196ff4d813f02c3b0c3942bf393845a9878a84f93",
        "encryptionPublicKey": "0x02ba413698fcee5f05e7e408ffca0824b76481d2ae3503e7efa8646ce9c4508077",
        "peerID": "12D3KooWMev7KJeLpi27gGihKeg9P9SegQHVgRXdzacj4CTZXeKp",
        "p2pk": "p2pk65tz3yuST8YJWgTfax9wRNq551veHX35K2HULjHZbjEanVtwSYs"
    },
    {
        "mainAcurastAccount": "5HNcNpUtmhafW5rgvvnAUoX51wSvUgjJZj2HqTMVpoXcTAXX",
        "deploymentAddress": "5EMkzUAKdG9aEQJd7b553EnQ9mKBCgGNQuicJexPJ8wjR4w8",
        "publicKey": "0x03f543667c112df88aa0938e0e0b43e7ebac2b34854fc402f1f09b3193131635e8",
        "encryptionPublicKey": "0x0280b450e0529ed0b53d576c4b03e742b35933e5b25ede878fce15a9137d8a960d",
        "peerID": "12D3KooWKbdcCjRNXWnqbAtkKDQC9AepqyedWDjVWEHoaW28cQ81",
        "p2pk": "p2pk68NvV3ccgzKfJwuGGtiUSXNxbQ59hfKfqEd6Vfvj6U3UMSAPhgy"
    },
    {
        "mainAcurastAccount": "5GSYF5QRZCXc3fSaZhCxzV9SBsfkkJDED93QiJkaQafBt44o",
        "deploymentAddress": "5CyLeNx94GegHJ2kbpuYUc2NPvxWUBQ5hNqvMWQQdHsr8ujb",
        "publicKey": "0x031911b1c9926d9483e8ec79256f61152452eb77d1fb4bb4089c419c467dba29a2",
        "encryptionPublicKey": "0x02e09a3f51c6368871b22e0c7622d80d736c4ed3fe6b73faca4df8c8f645725e78",
        "peerID": "12D3KooWNNESQ2eKLdcpNsZLG6A1V5Q5vnzt1V7vfA2CokiWKxXe",
        "p2pk": "p2pk66hwvK4U3abkNn3kHk5PikpLDSLdyu4wHDKpmrKjuoTgiWYNZrw"
    },
    {
        "mainAcurastAccount": "5FpdWEAG3MtH2NHbVhjQrPNdNwj87ePwDRQrw8zn9sPXUMba",
        "deploymentAddress": "5GjjRK69bp6MjVfKPspj66FTM14S2n8cUtLisqFaXzgHvigg",
        "publicKey": "0x022c4d000271d5939d2227007ae6a0f280352db70a25963937003ede54ef4b197f",
        "encryptionPublicKey": "0x03ab3e96759826e43b60f6996f97a2ed3c1da7dc26b29cf406e9b40367085fe9c2",
        "peerID": "12D3KooWMeqYjAjpwzPE6EANgHshiWuHxeBvLJcjBmhFXYQnRjLL",
        "p2pk": "p2pk64ufzQXao26NKdLctkUaRriymzW9zJdbbzvbdD5APdjQDS2SSj9"
    },
    {
        "mainAcurastAccount": "5FSYvcmw7y6ncCa2DNYVuhhnd5qEVJnpXUJq8JWF3oHduoDo",
        "deploymentAddress": "5HEfYiqaVfFhEADRoyjFPiXvYimAaggNE4niL9UJ19bk2bSk",
        "publicKey": "0x03a71736b7f53a9de4598d6db4aade4cf0c3becc2f88a03b4e2c318732e0167a46",
        "encryptionPublicKey": "0x033bcaa244217b14008785c23ee0bd14671c203b52db12f2b402d1bae41ecb9bad",
        "peerID": "12D3KooWEAWxyPxqkyL5NP1fn43yiRx7cVXV6QF1K8DfJZPE2mdM",
        "p2pk": "p2pk67nVfpVKVffchroR39ucDsiTdq61gEWFtTfRqZLCfuxhYuknqfA"
    },
    {
        "mainAcurastAccount": "5F91pguo8sENrgEgM1u7tMQymy6MdxmvVsaedBpM2N7t1vDc",
        "deploymentAddress": "5DFVk2m13PXkSivcuybU6w5WSJEh9SoomqdcoTEzPgo6ndZP",
        "publicKey": "0x038b5a70b1bb19460328be887408b8606fcf8dea3ae22e7e74a451b45e891ad947",
        "peerID": "12D3KooWLo98fMpxeMbMLPQRmgHB9so6WsSdLN6vJsLBCeich5tv",
        "p2pk": "p2pk67aH9yUkS1QcqDEu6z829zPbJ6RP4brgLq98VTgNsGg1EhGR7Ua"
    },
    {
        "mainAcurastAccount": "5GngFGRnFVp2pvdBRhgegGohsqSGwfz8qGkbXAgzEfGTXxRu",
        "deploymentAddress": "5CU2aM3qEm53LrXe8f9CDt8MG3xvkT2XTwMXRTSsWPLFgd1e",
        "publicKey": "0x0341138309c9da6abfd6595a5a88c056c4bab0118a25d84acb69c3b5e062c9f9d0",
        "encryptionPublicKey": "0x03c3d0ea4fc03a32aa258396be621507f1611b9022272f321f8326c993afad59be",
        "peerID": "12D3KooWPDfHrUDky1brcgP71L7fgcSfmmWUvXCkwSdRiMfqPGHV",
        "p2pk": "p2pk671Zr7ggxcxzXnT9LqBQBiKKUcgd1sAmpxFdRR9vx84BHvoosnQ"
    }
]

const results = {}

console.log(processors.length);

processors.forEach(processor => {
    const url = `https://${processor.mainAcurastAccount.toLowerCase()}.acu.run`;
    results[url] = { health: "pending", version: null, infoStatus: "pending" };

    fetch(`${url}/health`)
        .then(response => response.json())
        .then(data => {
            console.log("---");
            console.log(data);
            console.log(url);
            results[url].health = data.status === "ok" ? "ok" : "fail";
        }).catch(error => {
            results[url].health = "fail";
            console.log("Error /health", url, error);
        });

    fetch(`${url}/info`)
        .then(response => response.json())
        .then(data => {
            const version = data?.report?.acurast?.version ?? null;
            results[url].version = version;
            results[url].infoStatus = version ? "success" : "fail";
        }).catch(error => {
            results[url].infoStatus = "fail";
            console.log("Error /info", url, error);
        });
});

function tallyVersions(entries) {
    const counts = {};
    entries.forEach(r => {
        const v = r.version ?? "unknown";
        counts[v] = (counts[v] || 0) + 1;
    });
    return counts;
}

setInterval(() => {
    const ok = [];
    const fail = [];
    const pending = [];
    Object.entries(results).forEach(([url, r]) => {
        const line = `${url} health=${r.health} info=${r.infoStatus} version=${r.version}`;
        const bucket = { line, version: r.version };
        if (r.health === "ok" && r.infoStatus === "success") {
            ok.push(bucket);
        } else if (r.health === "pending" || r.infoStatus === "pending") {
            pending.push(bucket);
        } else {
            fail.push(bucket);
        }
    });
    console.log("--- OK ---");
    ok.forEach(b => console.log(b.line));
    console.log("--- FAIL ---");
    fail.forEach(b => console.log(b.line));
    if (pending.length) {
        console.log("--- PENDING ---");
        pending.forEach(b => console.log(b.line));
    }
    console.log("--- VERSION SUMMARY ---");
    console.log(`OK   (${ok.length}):`, tallyVersions(ok));
    console.log(`FAIL (${fail.length}):`, tallyVersions(fail));
}, 5000)
