"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "react-toastify";
import {
  MADRASA_LOCATION,
  isWithinMadrasaGeofence,
} from "@/lib/attendance-config";

/**
 * Shared hook for live clock (1s interval) and GPS / Geofence verification
 * used across Teacher and Staff self-service attendance pages.
 */
export function useAttendanceGeolocation({
  enabled = true,
  passAccuracyToGeofence = false,
  unsupportedMessage = "আপনার ব্রাউজারে Geolocation সমর্থিত নয়।",
  unsupportedToastType = "error",
} = {}) {
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [currentCoords, setCurrentCoords] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [geofenceStatus, setGeofenceStatus] = useState(null);
  const requestSeqRef = useRef(0);

  // Live Clock updating every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const requestLocation = useCallback(
    (onSuccess, options = {}) => {
      const force = Boolean(options?.force);
      const onError = typeof options?.onError === "function" ? options.onError : null;

      if (!enabled && !force) return;
      if (!navigator.geolocation) {
        setLocationError(unsupportedMessage);
        if (unsupportedToastType === "warning") {
          toast.warning(unsupportedMessage);
        } else {
          toast.error(unsupportedMessage);
        }
        if (onError) onError(unsupportedMessage);
        return;
      }

      const seqId = ++requestSeqRef.current;
      setIsLocating(true);
      setLocationError(null);

      const handleSuccess = (position) => {
        if (seqId !== requestSeqRef.current) return;
        const { latitude, longitude, accuracy } = position.coords;
        const roundedAccuracy = Math.round(accuracy || 0);
        const coords = passAccuracyToGeofence
          ? {
              lat: latitude,
              lng: longitude,
              accuracy: roundedAccuracy,
              timestamp: Date.now(),
            }
          : { lat: latitude, lng: longitude, accuracy: roundedAccuracy };

        setCurrentCoords(coords);

        const check = passAccuracyToGeofence
          ? isWithinMadrasaGeofence(
              latitude,
              longitude,
              MADRASA_LOCATION.RADIUS_METERS,
              roundedAccuracy
            )
          : isWithinMadrasaGeofence(latitude, longitude);

        const statusObj = {
          ...check,
          accuracy: roundedAccuracy,
        };
        setGeofenceStatus(statusObj);
        setIsLocating(false);

        if (typeof onSuccess === "function") {
          onSuccess(coords, statusObj);
        }
      };

      const reportFailure = (error) => {
        if (seqId !== requestSeqRef.current) return;
        setIsLocating(false);
        let msg = "লোকেশন প্রাপ্তিতে সমস্যা হয়েছে।";
        if (error.code === error.PERMISSION_DENIED) {
          msg =
            "অনুগ্রহ করে ব্রাউজার ও ডিভাইসের GPS/লোকেশন পারমিশন অন করুন।";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = "ডিভাইসের অবস্থান শনাক্ত করা সম্ভব হয়নি।";
        } else if (error.code === error.TIMEOUT) {
          msg = "লোকেশন পেতে অতিরিক্ত সময় লাগছে। আবার চেষ্টা করুন।";
        }
        setLocationError(msg);
        toast.warning(msg);
        if (onError) onError(msg, error);
      };

      navigator.geolocation.getCurrentPosition(
        handleSuccess,
        (error) => {
          if (seqId !== requestSeqRef.current) return;
          // Fallback to network/balanced location indoors when high-accuracy GPS times out or is unavailable
          if (
            error.code === error.TIMEOUT ||
            error.code === error.POSITION_UNAVAILABLE
          ) {
            navigator.geolocation.getCurrentPosition(
              handleSuccess,
              reportFailure,
              {
                enableHighAccuracy: false,
                timeout: 15000,
                maximumAge: 60000,
              }
            );
            return;
          }
          reportFailure(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    },
    [enabled, passAccuracyToGeofence, unsupportedMessage, unsupportedToastType]
  );

  // Request location on component mount (only when enabled)
  useEffect(() => {
    if (!enabled) return;
    const timer = setTimeout(() => {
      requestLocation();
    }, 0);
    return () => clearTimeout(timer);
  }, [enabled, requestLocation]);

  return {
    currentTime,
    currentCoords,
    locationError,
    isLocating,
    geofenceStatus,
    requestLocation,
  };
}
