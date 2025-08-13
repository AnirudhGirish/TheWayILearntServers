import http from "http";
import systemFile from "fs";
import path from "path";
import url from "url";

const PORT = 3001;

function handleCORS(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function readDB() {
  const filePath = path.resolve("db.json");
  const readData = systemFile.readFileSync(filePath, { encoding: "utf-8" });
  return JSON.parse(readData);
}

function writeDB(data) {
  const filePath = path.resolve("db.json");
  systemFile.writeFileSync(filePath, JSON.stringify(data), {
    encoding: "utf-8",
  });
}

function hashPwd(password) {
  return password + "hashed";
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    handleCORS(req, res);
    res.writeHead(204);
    return res.end();
  }

  handleCORS(req, res);

  res.setHeader("x-author", "anirudh");
  res.setHeader("Content-Type", "application/json");

  const parsed = url.parse(req.url, true);
  const parsedUrl = parsed.pathname;
  const { method } = req;

  if (parsedUrl === "/signup" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const { name, username, mobilenumber, email, password } = JSON.parse(body);

        const users = readDB();

        if (users.some((user) => user.username === username && user.email === email)) 
        {
          res.writeHead(400, "User exists already with this username");
          return res.end(
            JSON.stringify({ message: "Username or email already taken" })
          );
        }

        const newUser = {
          id: users.length + 1,
          name: name,
          username: username,
          number: mobilenumber,
          email: email,
          password: hashPwd(password),
        };

        users.push(newUser);
        writeDB(users);

        res.writeHead(201, "User created successfully");
        return res.end(
          JSON.stringify({
            message: "User created successfully",
            user: newUser,
          })
        );
      } catch (error) {
        console.log("Error during signup:", error);
        res.writeHead(400, "Bad Request");
        return res.end(JSON.stringify({ message: "Invalid data" }));
      }
    });
  } else if (parsedUrl === "/signin" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const { username, password } = JSON.parse(body);
  
        const users = readDB();
  
        const user = users.find(
          (u) => u.username === username && u.password === hashPwd(password)
        );
        if (!user) {
          res.writeHead(401, "Invalid Credentials");
          return res.end(JSON.stringify({ message: "Invalid credentials" }));
        }
  
        res.writeHead(200, "User logged in");
        return res.end(JSON.stringify({ message: "User logged in", data: user }));
      } catch (error) {
        console.log("Error during signup:", error);
        res.writeHead(400, "Bad Request");
        return res.end(JSON.stringify({ message: "Invalid data" }));
      }
    });
  } else {
    res.writeHead(404, "Not Found");
    res.end(JSON.stringify({ message: "Route not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
