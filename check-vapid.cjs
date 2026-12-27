const crypto = require("crypto");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter VAPID private key: ", (privateKey) => {
  rl.question("Enter VAPID public key: ", (publicKey) => {
    try {
      const ecdh = crypto.createECDH("prime256v1");

      ecdh.setPrivateKey(
        Buffer.from(privateKey.trim(), "base64url")
      );

      const derivedPublic = ecdh
        .getPublicKey(null, "uncompressed")
        .toString("base64url");

      console.log(
        derivedPublic === publicKey.trim()
          ? "MATCH: Keys are compatible."
          : "MISMATCH: Keys do not match."
      );
    } catch {
      console.log("ERROR: Invalid key format.");
    }

    rl.close();
  });
});