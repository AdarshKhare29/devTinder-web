import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/reducers/feedSlice";
import UserCard from "../Components/userCard";

const Feed = () => {
  // const [users,setUsers]=useState([])
  const dispatch = useDispatch();
  const feedUser = useSelector((store) => store.feed);

  const getFeed = async () => {
    try {
      let res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
      console.log(res?.data?.data);
      dispatch(addFeed(res?.data?.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);
  return (
    <div className="flex justify-center items-center flex-col my-18 ">
      {feedUser && feedUser.map((user) => <UserCard user={user} />)}
    </div>
  );
};
export default Feed;
