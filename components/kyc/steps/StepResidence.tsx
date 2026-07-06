"use client";

import { useState } from "react";
import { ResidenceDetails } from "@/types/kyc";
import { Field, inputClass } from "@/components/kyc/FieldHelpers";

export default function StepResidence({
  value,
  onChange,
}: {
  value: ResidenceDetails;
  onChange: (v: ResidenceDetails) => void;
}) {
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  function set<K extends keyof ResidenceDetails>(key: K, val: ResidenceDetails[K]) {
    onChange({ ...value, [key]: val });
  }

  function pinCurrentLocation() {
    setLocating(true);
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError("GPS is not available on this device.");
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          ...value,
          gpsLat: pos.coords.latitude.toFixed(6),
          gpsLng: pos.coords.longitude.toFixed(6),
        });
        setLocating(false);
      },
      () => {
        setLocationError("Location access was denied. You can enter coordinates manually.");
        setLocating(false);
      }
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="District" required>
        <input className={inputClass} value={value.district} onChange={(e) => set("district", e.target.value)} />
      </Field>
      <Field label="City / Town" required>
        <input className={inputClass} value={value.cityTown} onChange={(e) => set("cityTown", e.target.value)} />
      </Field>
      <Field label="Parish">
        <input className={inputClass} value={value.parish} onChange={(e) => set("parish", e.target.value)} />
      </Field>
      <Field label="Village" required>
        <input className={inputClass} value={value.village} onChange={(e) => set("village", e.target.value)} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Physical Address" required>
          <input
            className={inputClass}
            value={value.physicalAddress}
            onChange={(e) => set("physicalAddress", e.target.value)}
            placeholder="Plot / street / landmark"
          />
        </Field>
      </div>
      <Field label="Years at Current Address">
        <input
          type="number"
          className={inputClass}
          value={value.yearsAtAddress}
          onChange={(e) => set("yearsAtAddress", e.target.value)}
        />
      </Field>
      <div />
      <div className="sm:col-span-2 rounded-xl border-[1.5px] border-dashed border-[--line] bg-cloud p-5">
        <p className="text-[13px] font-semibold mb-2">
          GPS Coordinates <span className="text-ink/50 font-normal">(optional, for field officer visit)</span>
        </p>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            className={inputClass}
            placeholder="Latitude"
            value={value.gpsLat}
            onChange={(e) => set("gpsLat", e.target.value)}
          />
          <input
            className={inputClass}
            placeholder="Longitude"
            value={value.gpsLng}
            onChange={(e) => set("gpsLng", e.target.value)}
          />
        </div>
        <button
          type="button"
          onClick={pinCurrentLocation}
          disabled={locating}
          className="btn btn-outline text-[13px]"
        >
          {locating ? "Locating..." : "📍 Pin My Current Location"}
        </button>
        {locationError && <p className="text-[12.5px] text-red-700 mt-2">{locationError}</p>}
        <p className="text-[11.5px] text-ink/45 mt-2">
          On the field-officer version of this form, this pin drops directly onto a Google Map.
        </p>
      </div>
    </div>
  );
}
