
interface LoginData {
  email: string;
  password: string;
}




export const loginUser = async (data: LoginData) => {
  const response = await api.post('/auth/login', data);
  
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data.user)); // User Data
    localStorage.setItem('accessToken', response.data.accessToken);   
  }
  
  return response.data;
};
