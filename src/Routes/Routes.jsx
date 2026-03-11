import React from 'react';

import { createBrowserRouter,
        } from "react-router";
import roots from '../Pages/Roots/roots';
import Home from '../Pages/Home/Home';
import Error from '../Pages/Error/Error';
import AllApp from '../Pages/AllApp/AllApp';
import Woman from '../Pages/Woman/Woman';



 export const router = createBrowserRouter([
  {
    path: "/",
    Component:roots,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        loader: () => fetch ('/card2.json'),
        path: "/",
       Component:Home

      },
      {
        
        path: "/app",
        loader: () => fetch ('/card1.json'),
        Component:AllApp,
      },
      {
        path: "/woman",
         loader: () => fetch ('/Women.json'),
         Component:Woman,

      }
    ]
  },
]);
       