const initialState = {
  loading: false,
  success: false,
  error: null,
  data: [], // all mains questions
};

export const mainsReducer = (state = initialState, action) => {
  switch (action.type) {
    case "MAINS_CREATE_REQUEST":
    case "MAINS_LIST_REQUEST":
    case "MAINS_UPDATE_REQUEST":
    case "MAINS_DELETE_REQUEST":
      return { ...state, loading: true, success: false, error: null };

    case "MAINS_CREATE_SUCCESS":
      return {
        ...state,
        loading: false,
        success: true,
        data: [...state.data, action.payload.data],
      };

    case "MAINS_LIST_SUCCESS":
      return {
        ...state,
        loading: false,
        data: action.payload.data,
      };

    case "MAINS_UPDATE_SUCCESS":
      return {
        ...state,
        loading: false,
        success: true,
        data: state.data.map((q) =>
          q._id === action.payload.data._id ? action.payload.data : q
        ),
      };

    case "MAINS_DELETE_SUCCESS":
      return {
        ...state,
        loading: false,
        success: true,
        data: state.data.filter((q) => q._id !== action.payload.id),
      };

    case "MAINS_CREATE_FAIL":
    case "MAINS_LIST_FAIL":
    case "MAINS_UPDATE_FAIL":
    case "MAINS_DELETE_FAIL":
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
