import express, { Application, Request, Response } from "express";

const app = express();
const port = 3060;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

let Users: User[] = [
  {
    id: 1,
    firstname: "John",
    lastname: "Doe",
    email: "JohnDoe@email.com",
    password: "John",
  },
];

async function getActivity() {
  try {
    app.get("/users", (req: Request, res: Response) => {
      res.status(200).json({ message: "These are your Users:", data: Users });
    });
  } catch (error) {
    console.error("ERROR: ${error}");
  }
}
getActivity();

async function getActivity1() {
  try {
    app.get("/userId", (req: Request, res: Response) => {
      const id = Number(req.query.id);
      const user = Users.find((e) => e.id === id);

      if (!user) return res.status(404).json({ message: "User not found" });

      res.status(200).json({ message: "This is the User:", data: user });
    });
  } catch (error) {
    console.error("ERROR: ${error}");
  }
}

getActivity1();

async function getActivity2() {
  try {
    app.post("/signUp", (req: Request<{}, {}, User>, res: Response) => {
      const { firstname, lastname, email, password } = req.body;
      const userExists = Users.find((e) => e.email === email);

      if (userExists) res.status(400).json({ message: "User Already Exists" });

      if (!firstname || !lastname || !email || !password) {
        res.status(400).json({ message: "Please fill all fields" });

        const newUser: User = {
          id: Users.length + 1,
          firstname: "Tola",
          lastname: "James",
          email: "Tola@gmail.com",
          password: "Tola1234",
          createdAt: new Date(),
        };

        Users.push(newUser);
        res
          .status(201)
          .json({ message: "User Created Successfully", data: newUser });
      }
    });
  } catch (error) {
    console.error("ERROR: ${error}");
  }
}

getActivity2();

async function getActivity3() {
  try {
    app.post("/login", (req: Request<User>, res: Response) => {
      const { email, password } = req.body;

      const userIndex = Users.findIndex((e) => e.email === email);

      if (Users[userIndex]?.password !== password)
        res.status(400).json({ message: "Invalid Password" });

      if (userIndex === -1)
        res.status(400).json({ message: "User does not exist" });

      if (!email || !password)
        res.status(400).json({ message: "Please fill all fields" });

      if (email && password) {
        res.status(201).json({ message: "This is your account" });
      }
    });
  } catch (error) {
    console.error("ERROR: ${error}");
  }
}
getActivity3();

async function getActivity4() {
  try {
    app.patch("/Userinfo", (req: Request, res: Response) => {
      const { firstname, lastname, email, password } = req.body;

      const userIndex = Users.findIndex((e) => e.email === email);

      if (userIndex === -1)
        res.status(400).json({ message: "User does not exist" });

      if (Users[userIndex]) {
        if (firstname) Users[userIndex].firstname === firstname;
        if (lastname) Users[userIndex].lastname === lastname;
        if (email) Users[userIndex].email === email;
        if (password) Users[userIndex].password === password;

        res.status(200).json({
          message: "User updated Successfully",
          data: Users[userIndex],
        });
      }
    });
  } catch (error) {
    console.error("ERROR: ${error}");
  }
}

getActivity4();

async function getActivity5() {
  try {
    app.delete("/deleteinfo", (req: Request, res: Response) => {
      const { firstname, lastname, email, password } = req.body;

      const userIndex = Users.findIndex((e) => e.email === email);

      if (userIndex === -1)
        res.status(400).json({ message: "User does not exist" });

      Users.splice(userIndex);
      res.status(200).json({ message: "Account Deleted Successfully" });
    });
  } catch (error) {
    console.error("ERROR: ${error}");
  }
}

getActivity5();

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
