import axios from 'axios';

const commonAPI = async (httpmethod, url, reqBody, reqHeader) => {
  const reqConfig = {
    method: httpmethod,
    url,
    data: reqBody,
    headers: reqHeader, 
  };

  try {
    const res = await axios(reqConfig);
    return res; // successful response
  } catch (err) {
   
    if (err.response) {
      return err.response;
    } else {
      throw err;
    }
  }
};

export default commonAPI;
