"use client"

import React, { useState } from 'react'
import { UserButton, useUser } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
import Loader from './Loader'
import Link from 'next/link'
import Image from 'next/image'
import Menu from './Menu'
import { useUser } from '@clerk/nextjs'


const LeftSideBar = () => {
  const {user,isLoaded}=useUser();

const [loading,setLoading]=useState(true)
const [userData,setUserData]=useState({})

const getUser = async () => {
  const response = await fetch(`/api/user/${user.id}`)
  const data = await response.json()
  setUserData(data)
  setLoading(false)
}

useEffect(() => {
  getUser()
}, [user])


  return ( loading||!isLoaded?<Loader/>:(
   <div className="h-screen left-0 top-0 sticky overflow-auto px-10 py-6 flex flex-col gap-6 max-md:hidden 2xl:w-[350px] pr-20 -webkit-scrollbar {
    width: 3px;
    height: 3px;
    border-radius: 2px;
  }">
      <Link href="/">
        <Image src="" alt="logo" width={200} height={200} />
      </Link>

      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 items-center text-light-1">
          <Link href={""}>
            <Image
              src={"/assets/logo.png"}
              alt="profile photo"
              width={50}
              height={50}
              className="rounded-full"
            />
          </Link>
          <p className="text-small-bold">
            {userData?.firstName} {userData?.lastName}
          </p>
        </div>
        <div className="flex flex-row  justify-between">
          <div className="flex flex-col items-center">
            <p className="text-base-bold">{userData?.posts.length}</p>
            <p className="">Posts</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-base-bold">1{userData?.followers.length}</p>
            <p className="">Followers</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-base-bold">{userData?.following.length}</p>
            <p className="">Following</p>
          </div>
        </div>
      </div>

      <hr />

      <Menu />

      <hr />

      <div className="flex gap-4 items-center">
        <UserButton appearance={{ baseTheme: dark }} />
        <p className="text-light-1 text-green-900">Manage Account</p>
      </div>
    </div>)
  );
};

export default LeftSideBar;