import React from "react";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoFacebook } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <>
      <div className="w-full p-10 bg-black">
        <div className="w-[90%] m-auto grid grid-cols-1 gap-8 text-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          <div className="w-full py-4">
            <div className="flex flex-col items-center justify-center gap-3 md:flex-row md:justify-start">
              <img
                src="https://imgs.search.brave.com/LPRDvZe72C5MOLakfS7CQnRj2vd9Cfd8E6-30y4j_Fo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YXByb3h5LnR2dHJv/cGVzLm9yZy93aWR0/aC8xMjAwL2h0dHBz/Oi8vc3RhdGljLnR2/dHJvcGVzLm9yZy9w/bXdpa2kvcHViL2lt/YWdlcy9oZWxsb2tp/dHR5XzUucG5n"
                alt=""
                className="w-[50px] h-[50px] rounded-full object-contain"
              />
              <h1 className="text-2xl font-bold text-white">Hello Kitty</h1>
            </div>
            <p className="py-7 w-[85%] m-auto text-white">
              Classic looks for Men, Women & Kids.
            </p>
            <div className="flex justify-center gap-6 text-2xl text-white">
              <a href="" className="duration-300 hover:text-red-500">
                <IoLogoInstagram />
              </a>
              <a href="" className="duration-300 hover:text-red-500">
                <IoLogoFacebook />
              </a>
              <a href="" className="duration-300 hover:text-red-500">
                <FaLinkedinIn />
              </a>
              <a href="" className="duration-300 hover:text-red-500">
                <FaXTwitter />
              </a>
            </div>
          </div>

          <div className="w-full py-4">
            <h3 className="mb-3 font-bold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white hover:text-red-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-white hover:text-red-500">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="text-white hover:text-red-500">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-white hover:text-red-500">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="w-full py-4">
            <h3 className="mb-3 font-bold text-white">Shop</h3>
            <ul className="space-y-2">
              <li className="text-white hover:text-red-500">Mens Wear</li>
              <li className="text-white hover:text-red-500">Womens Wear</li>
              <li className="text-white hover:text-red-500">Kids Wear</li>
              <li className="text-white hover:text-red-500">Accessories</li>
            </ul>
          </div>

          <div className="w-full py-4">
            <h3 className="mb-3 font-bold text-white">Help</h3>
            <ul className="space-y-2">
              <li className="text-white hover:text-red-500">FAQ's</li>
              <li className="text-white hover:text-red-500">Return Policy</li>
              <li className="text-white hover:text-red-500">Order Status</li>
              <li className="text-white hover:text-red-500">
                Shipping & Delivery
              </li>
            </ul>
          </div>
          <div className="w-full py-4">
            <h3 className="mb-3 font-bold text-white">My Profile</h3>
            <ul className="space-y-2">
              <li className="text-white hover:text-red-500">My Account</li>
              <li className="text-white hover:text-red-500">Track Order</li>
              <li className="text-white hover:text-red-500">My Cart</li>
              <li className="text-white hover:text-red-500">Order History</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between pt-6 mt-10 border-t border-gray-700 md:flex-row">
          <p className="text-sm text-center text-gray-400 md:text-left">
            Copyright © 2025 Clothing Store. All rights reserved.
          </p>
          <div className="flex mt-4 space-x-3 md:mt-0">
            <img src="/card/paypal.png" alt="PayPal" className="h-8" />
            <img src="/card/paypal.png" alt="Visa" className="h-8" />
            <img src="/card/paypal.png" alt="MasterCard" className="h-8" />
            <img src="/card/paypal.png" alt="Discover" className="h-8" />
            <img src="/card/paypal.png" alt="Amex" className="h-8" />
          </div>
        </div>
      </div>
    </>
  );
}
