import axios from "axios";

// Create Mains Question
export const createMainsQuestion = (formData) => async (dispatch) => {
  try {
    dispatch({ type: "MAINS_CREATE_REQUEST" });

    const { data } = await axios.post("http://localhost:3001/admin/mains", formData);

    dispatch({ type: "MAINS_CREATE_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "MAINS_CREATE_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Get All Mains Questions
export const getAllMainsQuestions = () => async (dispatch) => {
  try {
    dispatch({ type: "MAINS_LIST_REQUEST" });

    const { data } = await axios.get("http://localhost:3001/admin/mains");
//console.log(data)
    dispatch({ type: "MAINS_LIST_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "MAINS_LIST_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Update Mains Question
export const updateMainsQuestion = (id, formData) => async (dispatch) => {
  try {
    dispatch({ type: "MAINS_UPDATE_REQUEST" });

    const { data } = await axios.put(`http://localhost:3001/admin/mains/${id}`, formData);

    dispatch({ type: "MAINS_UPDATE_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "MAINS_UPDATE_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Delete Mains Question
export const deleteMainsQuestion = (id) => async (dispatch) => {
  try {
    dispatch({ type: "MAINS_DELETE_REQUEST" });

    const { data } = await axios.delete(`http://localhost:3001/admin/mains/${id}`);

    dispatch({ type: "MAINS_DELETE_SUCCESS", payload: { id, message: data.message } });
  } catch (error) {
    dispatch({
      type: "MAINS_DELETE_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};
