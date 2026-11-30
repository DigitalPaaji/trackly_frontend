

import { Slide, ToastContainer } from "react-toastify";
import "./globals.css";



export const metadata = {
  title: "TracklyCRM – Every lead, tracked to close",
  description: "A calm, fast CRM for teams that sell.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"

    >
      <body className="min-h-full flex flex-col">
     <ToastContainer
position="top-center"
autoClose={2500}
hideProgressBar
newestOnTop={false}
closeOnClick
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Slide}
/>
        {children}
    
        
        </body>
    </html>
  );
}
