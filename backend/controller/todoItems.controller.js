import todoModel from "../model/todoItems.model.js";

// //Get all items
export const readItem = async (req, res) => {
  try {
    const todos = await todoModel.find();
    res.json(todos);
  } catch (error) {
    console.log(`Error in read controller: ${error}`);
    res.status(500).json({ error: "Internal server error..." });
  }
};

//Create a new todo item
export const createItem = async (req, res) => {
  try {
    const { title, description } = req.body; // Extract title and description

    // Ensure title and description exist before saving
    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description are required" });
    }

    const newTodo = new todoModel({ title, description });
    await newTodo.save();

    res.status(201).json(newTodo);
  } catch (error) {
    console.log(`Error in create controller: ${error}`);
    res.status(500).json({ message: error.message });
  }
};

// Update a todo item
export const updateItem = async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;
    const updatedTodo = await todoModel.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(updatedTodo);
  } catch (error) {
    console.log(`Error in update controller: ${error}`);
    res.status(500).json({ message: error.message });
  }
};

// Delete a todo item
export const deleteItem = async (req, res) => {
  try {
    const id = req.params.id;
    await todoModel.findByIdAndDelete(id);
    res.status(204).end();
  } catch (error) {
    console.log(`Error in delete controller: ${error}`);
    res.status(500).json({ error: "Internal server error..." });
  }
};
