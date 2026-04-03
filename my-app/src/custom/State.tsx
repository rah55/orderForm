"use client";

import React, { useEffect, useState } from "react";

interface StateType {
  state_id: string;
  state_name: string;
}

export const useCountryStates = (countryCode: string) => {
  const [states, setStates] = useState<StateType[]>([]);

  const fetchStates = async () => {
    if (!countryCode) return;

    try {
      const res = await fetch(
        "https://qa2.franchise.backend.shipgl.in/api/v1/location/statesv2",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state_country_code: countryCode }),
        },
      );
      const data = await res.json();
      // ✅ check the response
      console.log("States API response:", data);

      const stateList: StateType[] = data?.data?.states || [];
      setStates(stateList);
      // reset state_id if current value is no longer valid
    } catch (err) {
      console.error(err);
      setStates([]);
    }
  };

  useEffect(() => {
    fetchStates();
  }, [countryCode]);
  return states;
};
