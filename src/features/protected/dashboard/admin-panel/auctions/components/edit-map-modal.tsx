"use client";

import { useState } from "react";

import {
  DashboardModal,
  DashboardModalActions,
} from "@/features/protected/dashboard/admin-panel/auctions/shared/components/dashboard-modal";

import { FilePickerField, TextField } from "./form-fields";

import type { AuctionMapInput } from "../types/auction.types";

type EditMapModalProps = {
  isLoading: boolean;
  onConfirm: (input: AuctionMapInput) => void;
  onCancel: () => void;
};

/** تعديل خريطة المزاد. Mount it only while open so the fields reset. */
export function EditMapModal({
  isLoading,
  onConfirm,
  onCancel,
}: EditMapModalProps) {
  const [logo, setLogo] = useState<File | null>(null);
  const [geoJson, setGeoJson] = useState<File | null>(null);
  const [styleUrl, setStyleUrl] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const isValid =
    styleUrl.trim() !== "" && latitude.trim() !== "" && longitude.trim() !== "";

  return (
    <DashboardModal
      titleId="edit-map-title"
      title="تعديل خريطة المزاد"
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <div className="mt-8 space-y-4">
        {/* English labels, same as the Figma */}
        <FilePickerField
          id="map-logo"
          label="Logo"
          accept="image/*"
          fileName={logo?.name ?? null}
          onChange={setLogo}
          placeholder="Enter the logo"
        />
        <FilePickerField
          id="map-geojson"
          label="GeoJSON File"
          accept=".json,.geojson,application/geo+json,application/json"
          fileName={geoJson?.name ?? null}
          onChange={setGeoJson}
          placeholder="Enter the GeoJSON file"
        />
        <TextField
          id="map-style-url"
          label="Style URL"
          type="url"
          value={styleUrl}
          onChange={setStyleUrl}
          placeholder="Enter the style URL"
        />
        <TextField
          id="map-latitude"
          label="Latitude"
          type="number"
          value={latitude}
          onChange={setLatitude}
          placeholder="Enter the latitude"
        />
        <TextField
          id="map-longitude"
          label="Long"
          type="number"
          value={longitude}
          onChange={setLongitude}
          placeholder="Enter the longitude"
        />
      </div>

      <DashboardModalActions
        confirmLabel="حفظ"
        loadingLabel="جاري الحفظ..."
        isLoading={isLoading}
        confirmDisabled={!isValid}
        onConfirm={() =>
          onConfirm({
            logo,
            geoJson,
            styleUrl: styleUrl.trim(),
            latitude: latitude.trim(),
            longitude: longitude.trim(),
          })
        }
        onCancel={onCancel}
        className="mt-10"
      />
    </DashboardModal>
  );
}
