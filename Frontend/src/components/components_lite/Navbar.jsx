import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Bell, LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";

import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";
import useGetAppliedJobs from "@/hooks/useGetAllAppliedJobs";
import useGetAllAdminJobs from "@/hooks/useGetAllJAdminobs";

const Navbar = () => {
  useGetAppliedJobs();
  useGetAllAdminJobs();
  const { user } = useSelector((store) => store.auth);
  const { allAppliedJobs, allAdminJobs } = useSelector((store) => store.job);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/logout`,
        {},
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(null));
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Logout failed");
    }
  };

  return (
    <div className="bg-white border-b">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">

        {/* Logo */}
        <div>
          <Link
            to={
              user?.role === "Recruiter"
                ? "/admin/companies"
                : "/Home"
            }
          >
            <h1 className="text-2xl font-bold">
              <span className="text-[#6B3AC2]">Job</span>{" "}
              <span className="text-[#FA4F09]">Portal</span>
            </h1>
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-10">

          {/* Navigation Links */}
          <ul className="flex items-center gap-6 font-medium">

            {user?.role === "Recruiter" ? (
              <>
                <li>
                  <Link to="/admin/companies">Companies</Link>
                </li>

                <li>
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
                <li>
                  <Link to="/Profile">Profile</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/Home">Home</Link>
                </li>

                <li>
                  <Link to="/Browse">Browse</Link>
                </li>

                <li>
                  <Link to="/Jobs">Jobs</Link>
                </li>

                {user && (
                  <li>
                    <Link to="/Profile">Profile</Link>
                  </li>
                )}
              </>
            )}
          </ul>

          {/* Authentication Section */}
          {!user ? (
            <div className="flex items-center gap-2">

              <Link to="/login">
                <Button variant="outline">
                  Login
                </Button>
              </Link>

              <Link to="/register">
                <Button className="bg-red-600 hover:bg-red-700">
                  Register
                </Button>
              </Link>

            </div>
          ) : (
            <div className="flex items-center gap-4">
            {user.role === "Student" ? (
              <Popover>
                <PopoverTrigger asChild>
                  <div className="relative cursor-pointer mr-2">
                    <Bell className="w-6 h-6 text-gray-600 hover:text-[#6B3AC2] transition-colors" />
                    {allAppliedJobs.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {allAppliedJobs.length}
                      </span>
                    )}
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-64">
                  <h3 className="font-bold border-b pb-2 mb-2">Recent Applications</h3>
                  <div className="max-h-48 overflow-y-auto">
                    {allAppliedJobs.length > 0 ? (
                      allAppliedJobs.slice(0, 5).map((app, index) => (
                        <div key={index} className="text-sm py-1 border-b last:border-none">
                          <p className="font-medium truncate">{app?.job?.title}</p>
                          <p className="text-xs text-gray-500 capitalize">{app?.status}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No applications yet.</p>
                    )}
                  </div>
                  {allAppliedJobs.length > 5 && (
                    <Link to="/Profile" className="text-xs text-[#6B3AC2] mt-2 block text-center hover:underline">
                      View all applications
                    </Link>
                  )}
                </PopoverContent>
              </Popover>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <div className="relative cursor-pointer mr-2">
                    <Bell className="w-6 h-6 text-gray-600 hover:text-[#6B3AC2] transition-colors" />
                    {allAdminJobs.reduce((acc, job) => acc + (job.applications?.length || 0), 0) > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {allAdminJobs.reduce((acc, job) => acc + (job.applications?.length || 0), 0)}
                      </span>
                    )}
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-64">
                  <h3 className="font-bold border-b pb-2 mb-2">Applicants Overview</h3>
                  <div className="max-h-48 overflow-y-auto">
                    {allAdminJobs.length > 0 ? (
                      allAdminJobs.map((job, index) => (
                        <div key={index} className="text-sm py-1 border-b last:border-none flex justify-between items-center">
                          <p className="font-medium truncate max-w-[150px]">{job?.title}</p>
                          <span className="bg-gray-100 text-xs px-2 py-0.5 rounded-full font-bold">
                            {job.applications?.length || 0}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No jobs posted yet.</p>
                    )}
                  </div>
                  <Link to="/admin/jobs" className="text-xs text-[#6B3AC2] mt-2 block text-center hover:underline">
                    Manage all jobs
                  </Link>
                </PopoverContent>
              </Popover>
            )}

            {/* Profile */}
            <Popover>

                <PopoverTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt="profile"
                    />
                  </Avatar>
                </PopoverTrigger>

                <PopoverContent className="w-80">

                  <div className="flex items-center gap-4">

                    <Avatar>
                      <AvatarImage
                        src={user?.profile?.profilePhoto}
                        alt="profile"
                      />
                    </Avatar>

                    <div>
                      <h3 className="font-medium">
                        {user?.fullname}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {user?.profile?.bio}
                      </p>
                    </div>

                  </div>

                  {/* Student Profile */}
                  {user?.role === "Student" && (
                    <div className="mt-4">

                      <Link
                        to="/Profile"
                        className="flex items-center gap-2"
                      >
                        <User2 className="w-4 h-4" />
                        <Button variant="link">
                          Profile
                        </Button>
                      </Link>

                    </div>
                  )}

                </PopoverContent>

              </Popover>

              {/* Logout */}
              <Button
                onClick={logoutHandler}
                variant="destructive"
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;