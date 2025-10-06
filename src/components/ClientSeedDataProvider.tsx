"use client";

import { useEffect } from "react";
import { seedData } from "@/app/seed-data";

const ClientSeedDataProvider = () => {
  useEffect(() => {
    seedData();
  }, []);

  return null;
};

export default ClientSeedDataProvider;