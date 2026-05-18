const mongoose = require("mongoose");
const dns = require("dns");

const DEFAULT_DATABASE_NAME = "student_management";
const DEFAULT_DNS_SERVERS = ["8.8.8.8", "1.1.1.1"];

const configureDnsResolvers = () => {
  const dnsServers = process.env.DNS_SERVERS
    ? process.env.DNS_SERVERS.split(",").map((server) => server.trim())
    : DEFAULT_DNS_SERVERS;

  dns.setServers(dnsServers);
};

const prepareMongoUri = (mongoUri) => {
  const trimmedUri = mongoUri.trim();

  if (!trimmedUri.startsWith("mongodb://") && !trimmedUri.startsWith("mongodb+srv://")) {
    throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://");
  }

  const protocolEnd = trimmedUri.indexOf("://") + 3;
  const protocol = trimmedUri.slice(0, protocolEnd);
  const rest = trimmedUri.slice(protocolEnd);
  const lastAtIndex = rest.lastIndexOf("@");

  let safeUri = trimmedUri;

  if (lastAtIndex !== -1) {
    const credentials = rest.slice(0, lastAtIndex);
    const hostAndPath = rest.slice(lastAtIndex + 1);
    const colonIndex = credentials.indexOf(":");

    if (colonIndex !== -1) {
      const username = credentials.slice(0, colonIndex);
      const password = credentials.slice(colonIndex + 1);
      safeUri = `${protocol}${encodeURIComponent(username)}:${encodeURIComponent(password)}@${hostAndPath}`;
    }
  }

  const uriParts = safeUri.split("?");
  const baseUri = uriParts[0].replace(/\/$/, "");
  const queryString = uriParts[1] ? `?${uriParts[1]}` : "";
  const hostSection = baseUri.slice(protocolEnd);
  const hasDatabaseName = hostSection.includes("/") && !hostSection.endsWith("/");

  if (hasDatabaseName) {
    return safeUri;
  }

  return `${baseUri}/${process.env.DB_NAME || DEFAULT_DATABASE_NAME}${queryString}`;
};

const connectDB = async () => {
  try {
    configureDnsResolvers();

    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("MONGO_URI is missing from the environment variables");
    }

    const connection = await mongoose.connect(prepareMongoUri(mongoUri));
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    if (error.code === "ECONNREFUSED" && error.syscall === "querySrv") {
      console.error(
        "MongoDB SRV DNS lookup failed. Your MongoDB URL is being read, but Node could not resolve the Atlas SRV record."
      );
      console.error(
        "Check DNS/VPN/proxy settings, or set DNS_SERVERS in .env to working DNS resolvers for your network."
      );
    }

    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
