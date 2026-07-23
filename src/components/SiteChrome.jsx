"use client";

import { useState } from "react";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";


/** All the persistent client-side chrome, mounted once from the root layout. */
export default function SiteChrome() {

  return (
    <>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <Nav />
    </>
  );
}
