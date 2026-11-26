import React from "react";
import { useState } from "react";
import data from "./Component/data.jsx";
import Checkbox from "./Component/checkbox.jsx";
const App = () => {
  const [formData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Country: "India",
    street_address: "",
    City: "",
    State: "",
    Postal_Code: "",
    Comments_checked: false,
    Offers_checked: false,
    Candidates_checked: false,
    Push_Notifications: "",
  });
  console.log(formData);

  function changeHandler(event) {
    const { name, type, value, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function SubmitHandler(event) {
    event.preventDefault();
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center py-5">
      <form
        onSubmit={SubmitHandler}
        className="w-full md:max-w-[50%] mx-auto shadow p-8 bg-white border border-gray-300 "
      >
        <fieldset className="flex flex-col gap-y-2">
          {/* First Name  Input*/}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              First Name
            </div>
            <input
              onChange={changeHandler}
              type="text"
              name="FirstName"
              value={formData.FirstName}
              placeholder="Moinul"
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>
          {/* Last Name Input  */}
          <div>
            <div>Last Name</div>
            <input
              onChange={changeHandler}
              type="text"
              name="LastName"
              value={formData.LastName}
              placeholder="Hasan"
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>
          {/* Email address Input */}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              Email address
            </div>
            <input
              onChange={changeHandler}
              type="email"
              name="Email"
              value={formData.Email}
              placeholder="Moinulhasan532005@gmail.com"
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>
          {/* Country  */}
          <div>
            <label htmlFor="Country">
              <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
                Country
              </div>
              <select
                onChange={changeHandler}
                name="Country"
                id="Country"
                value={formData.Country}
                className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
              >
                <option value="India">India</option>
                <option value="America">America</option>
                <option value="Europe">Europe</option>
                <option value="Scotland">Scotland</option>
                <option value="Singapur">Singapur</option>
              </select>
            </label>
          </div>
          {/* Street address  */}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              Street address
            </div>
            <input
              onChange={changeHandler}
              type="text"
              name="street_address"
              value={formData.street_address}
              placeholder="1234 main st"
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>

          {/* City  */}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              City
            </div>
            <input
              onChange={changeHandler}
              type="text"
              placeholder="BirsinghPur Pali"
              name="City"
              value={formData.City}
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>

          {/* State / Provinces  */}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              State / Province
            </div>
            <input
              onChange={changeHandler}
              type="text"
              placeholder="Madhya Pradesh"
              name="State"
              value={formData.State}
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>

          {/* ZIP / Postal Code  */}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              ZIP / Postal Code
            </div>
            <input
              type="tel"
              maxLength={6}
              placeholder="484551"
              name="Postal_Code"
              value={formData.Postal_Code}
              onChange={changeHandler}
              className="mt-1 block w-full rounded-md border border-gray-300 py-1.5 px-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 bg-white"
            />
          </div>
          <div className="text-lg font-semibold">By Email</div>

          {data.map((item) => {
            return (
              <Checkbox
                key={item.id}
                {...item}
                name={item.title}
                id={item.title}
                checked={formData[item.title]}
                onChange={changeHandler}
              />
            );
          })}
          {/* Push Notification  */}
          <div>
            <div className="block text-lg font-medium leading-6 text-gray-900 mt-2">
              Push Notifications
            </div>
            <p className="mt-1 text-gray-500 font-semibold text-sm">
              These are delivered via sms to your mobile phone.
            </p>

            <div className="flex flex-row  items-center gap-x-5 mt-2">
              <input
                onChange={changeHandler}
                type="radio"
                name="Push_Notifications"
                id="Push_Notifications"
                value="Everything"
                checked={formData.Push_Notifications === "Everything"}
              />
              <label
                htmlFor="Push_Notifications"
                className="font-medium text-gray-900 text-md cursor-pointer select-none"
              >
                Everything
              </label>
            </div>
            <div className="flex  items-center gap-x-5 mt-2">
              <input
                onChange={changeHandler}
                type="radio"
                name="Push_Notifications"
                id="Same-as-email"
                value="Same as email"
                checked={formData.Push_Notifications === "Same as email"}
              />
              <label
                htmlFor="Same-as-email"
                className="font-medium text-gray-900 text-md cursor-pointer select-none"
              >
                Same as email
              </label>
            </div>
            <div className="flex  items-center gap-x-5 mt-2">
              <input
                onChange={changeHandler}
                type="radio"
                name="Push_Notifications"
                id="No-push-Notifications"
                value="No push Notifications"
                checked={
                  formData.Push_Notifications === "No push Notifications"
                }
              />
              <label
                htmlFor="No-push-Notifications"
                className="font-medium text-gray-900 text-md cursor-pointer select-none"
              >
                No push Notifications
              </label>
            </div>
          </div>

          {/* Save Button  */}

          <div>
            <button
              type="submit"
              className="font-semibold text-xl text-white bg-[#155dfc] cursor-pointer px-5 py-2 mt-2 rounded-md"
            >
              Save
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};

export default App;
