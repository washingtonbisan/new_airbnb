"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useUser } from "@/src/context/UserContext";
import { useToast } from "@/src/context/ToastContext";
import Button from "../shared/Button";
import Input from "../shared/Input";

const UserProfile: React.FC = () => {
  const { user, updateUser } = useUser();
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    bio: "",
  });

  if (!user) {
    return (
      <div className="text-center py-12">
        <p>Please log in to view your profile</p>
      </div>
    );
  }

  const handleSave = async () => {
    try {
      await updateUser(formData);
      setIsEditing(false);
      showToast("Profile updated successfully!", "success");
    } catch (error) {
      showToast("Failed to update profile", "error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        {/* Cover Image */}
        <div className="h-32 bg-gradient-to-r from-airbnb to-airbnb-dark" />

        {/* Profile Header */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end -mt-12 mb-6">
            <div className="relative w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 overflow-hidden bg-white">
              <Image
                src={user.avatar}
                alt={user.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:ml-6 flex-1">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-gray-500">
                Member since{" "}
                {(user as any).createdAt
                  ? new Date((user as any).createdAt).toLocaleDateString()
                  : "Unknown"}
              </p>
            </div>
            <Button
              variant={isEditing ? "secondary" : "primary"}
              onClick={() =>
                isEditing ? setIsEditing(false) : setIsEditing(true)
              }
              className="mt-4 sm:mt-0"
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>

          {/* Profile Content */}
          {isEditing ? (
            <div className="space-y-4">
              <Input
                label="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              <Input
                label="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
              <div>
                <label className="block text-sm font-medium mb-1">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={4}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-airbnb focus:border-transparent"
                  placeholder="Tell others about yourself..."
                />
              </div>
              <Button onClick={handleSave} fullWidth>
                Save Changes
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-500 mb-1">Email</h3>
                <p>{user.email}</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-500 mb-1">Bio</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {formData.bio || "No bio added yet."}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-500 mb-1">Host Status</h3>
                <p>{user.isHost ? "Active Host" : "Guest"}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
