import Users from "../model/usersSchema.model.js";

export const getAllUsers = async (_, response, next) => {
  try {
    const allUsers = (await Users.find({})) || [];
    if (allUsers.length <= 0)
      return response
        .status(404)
        .json({ message: "you don't have any users!" });

    return response.status(200).json({
      success: true,
      message: "fetching users successfully!",
      data: allUsers,
    });
  } catch (error) {
    console.log(`${error.message}`);
    // return response.status(500).json({ message: "Internal server error!" });
    next(error);
  }
};

export const getUserById = async (request, response, next) => {
  const {
    params: { id },
  } = request;
  try {
    const User = await Users.findById(id);
    if (!User) return response.status(400).json({ message: "User not found!" });
    return response.status(200).json({
      success: true,
      message: "fetching user by id successfully!",
      data: User,
    });
  } catch (error) {
    console.log(`${error.message}`);
    // return response.status(500).json({ message: "Internal server error!" });
    next(error);
  }
};

export const createUser = async (request, response, next) => {
  const {
    body: { name, age, email },
  } = request;
  try {
    if (!name || !age || !email)
      return response.status(400).json({ message: "all fields are required!" });

    const newUser = new Users({ name, age, email });
    const savedUser = await newUser.save();

    response.status(201).json({
      success: true,
      message: "new user created successfully!",
      data: savedUser,
    });
  } catch (error) {
    console.log(`${error.message}`);
    // return response.status(500).json({ message: "Internal server error!" });
    next(error);
  }
};

export const updateUser = async (request, response, next) => {
  const {
    params: { id },
  } = request;

  const {
    body: { name, age, email },
  } = request;

  try {
    const updatedUser = await Users.findByIdAndUpdate(
      id,
      { name, age, email }, // fields to update
      { new: true, runValidators: true } // return updated doc + validate schema
    );
    if (!updatedUser) {
      return response.status(404).json({ message: "User not found" });
    }
    return response.status(200).json({
      success: true,
      message: "user updated successfully!",
      data: updatedUser,
    });
  } catch (error) {
    console.log(`${error.message}`);
    // return response.status(500).json({ message: "Internal server error!" });
    next(error);
  }
};

export const deleteUser = async (request, response, next) => {
  const {
    params: { id },
  } = request;

  try {
    const deletedUser = await Users.findByIdAndDelete(id);
    if (!deletedUser)
      return response.status(404).json({ message: "User not found!" });

    return response.status(200).json({
      success: true,
      message: "user deleted successfully!",
      data: deletedUser,
    });
  } catch (error) {
    console.log(`${error.message}`);
    // return response.status(500).json({ message: "Internal server error!" });
    next(error);
  }
};
