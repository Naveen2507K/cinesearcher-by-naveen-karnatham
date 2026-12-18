import axios from "axios";
import { keysToCamelCase } from "neetocist";

const setHttpHeaders = () => {
  axios.defaults.headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
};

const transformResponseKeysToCamelCase = response => {
  if (response.data) {
    response.data = keysToCamelCase(response.data);
  }
};

const responseInterceptor = () => {
  axios.interceptors.response.use(response => {
    transformResponseKeysToCamelCase(response);
    console.log(response);

    return response.data;
  });
};

export default function intializeAxios() {
  axios.defaults.baseURL = "http://www.omdbapi.com/";
  setHttpHeaders();
  responseInterceptor();
}
