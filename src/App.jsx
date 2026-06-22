import React, { useEffect, useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [type, setType] = useState("");

  const [todos, setTodos] = useState([]);

  const getPosts = async () => {
    try {
      const response = await fetch("http://localhost:1337/api/todos");
      const data = await response.json();

      console.log(data);
      setTodos(data.data);
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:1337/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            title,
            body,
            type,
          },
        }),
      });

      const data = await response.json();

      console.log(data, response);

      if (response.status == 201) {
        alert("post has been created");
        (setBody(""), setTitle(""), setType(""));
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div>
      <h1>Add Todo</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          name=""
          id=""
          placeholder="Your Todo Post"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>

        <select
          name=""
          id=""
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option selected disabled value="">
            Select the Todo Type
          </option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Family">Family</option>
          <option value="Others">Others</option>
        </select>
        <button>Add Todo</button>
      </form>

      <div>
        <h1>Your Todos</h1>

        <div>
          {todos.map((todo, id) => (
            <div key={id}>
              <p>{todo.title}</p>
              <p>{todo.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
