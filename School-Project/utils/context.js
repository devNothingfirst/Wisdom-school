"use client";
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import Urls from "./api";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [event, setEvent] = useState([]);
  const [id, setId] = useState(null);

  useEffect(() => {
    try {
      axios
        .get(Urls.GETEVENTS)
        .then((res) => {
          if (res.status === 200) {
            setEvent(res.data);
          }
        })
        .catch((err) => {});
    } catch (error) {}
  }, []);

  function addEventType(events) {
    const today = new Date();

    return events.map((event) => {
      const eventDate = new Date(event.date);

      return {
        ...event,
        eventType: eventDate >= today ? "upcoming" : "past",
      };
    });
  }

  const finalData = addEventType(event);
  return (
    <DataContext.Provider value={{ finalData, id, setId }}>
      {children}
    </DataContext.Provider>
  );
};

export const UseData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("UseData must be used inside a DataProvider");
  }
  return context;
};
