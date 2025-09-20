// src/context/ApiContext.jsx
import { createContext, useContext, useState } from "react";
import axios from "axios";

// Create context
const ApiContext = createContext();

// Provider component
export const ApiProvider = ({ children }) => {
  axios.defaults.withCredentials = true;
  axios.defaults.withXSRFToken = true;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiUrl = "http://localhost:8000/api"; // Replace with your API base URL

  // GET all
  const getAll = async (endpoint, categoryId = null) => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiUrl}/${endpoint}`, {
        params: { category: categoryId },
      });
      setData(response.data.data);

      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err);
      console.error(err.response?.data);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // GET by ID
  const getById = async (endpoint, id) => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiUrl}/${endpoint}/${id}`);
      setData(response.data.data);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err);
      console.error(err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // POST
  const create = async (endpoint, payload) => {
    setCreateLoading(true);
    try {
      const response = await axios.post(`${apiUrl}/${endpoint}`, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setCreateLoading(false);
    }
  };

  // PUT
  const update = async (endpoint, id, payload) => {
    setUpdateLoading(true);
    try {
      const response = await axios.post(
        `${apiUrl}/${endpoint}/${id}`,
        payload,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setUpdateLoading(false);
    }
  };

  // DELETE
  const remove = async (endpoint, id) => {
    setDeleteLoading(true);
    try {
      const response = await axios.delete(`${apiUrl}/${endpoint}/${id}`);
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <ApiContext.Provider
      value={{
        data,
        loading,
        error,
        getAll,
        getById,
        create,
        update,
        remove,
        deleteLoading,
        createLoading,
        updateLoading,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

// Custom hook for using context
export const useApi = () => useContext(ApiContext);
