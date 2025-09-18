import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { sidebar } from "../common/sidebar";
import { useAuthentication } from "../lib/authentication";
import { useDispatch, useSelector } from "react-redux";
import { setLogout, setUser } from "../store/authentication";
import type { RootState } from "../store";
import { Dropdown, Space } from "antd";
import { DownOutlined } from "@ant-design/icons";
import type { MenuProps } from 'antd';
import ForgotPassword from "./forgot";

const logo = "data:image/png;base64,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";

function LayoutAdmin({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const user = useSelector((state: RootState) => state.authStore.user);
  const token = useSelector((state: RootState) => state.authStore.token);
  const { getUser, postLogout } = useAuthentication();
  const dispatch = useDispatch();
  const [isSidebar, setIsSidebar] = useState(false);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const toggleSidebar = () => setIsSidebar(!isSidebar);

  const handleLogout = () => {
    postLogout(token as string);
    dispatch(setLogout());
    navigate("/login");
  };

  useEffect(() => {
    if (token && !user) {
      getUser(token as string)
        .then((data) => {
          if (data) dispatch(setUser(data));
        })
        .catch((err) => console.error(err));
    }
  }, [token, user, getUser, dispatch]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setIsSidebar(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

    const items: MenuProps['items'] = [
        {
            key: 'profile',
            label: <Link to="/profile">Profile</Link>,
        },
        {
            key: 'forgot',
            label: <span onClick={() => setOpen(true)}>Forgot Password</span>,
        },
        {
            key: 'logout',
            label: <span onClick={handleLogout} className="hover:text-red-500">Sign out</span>,
        },
    ];

    return (
        <div>
            <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200">
                <div className="px-3 py-3 lg:px-5 lg:pl-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={toggleSidebar}
                            aria-controls="logo-sidebar"
                            type="button"
                            className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
                        >
                            <span className="sr-only">Open sidebar</span>
                            <svg
                                className="w-6 h-6"
                                aria-hidden="true"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                clipRule="evenodd"
                                fillRule="evenodd"
                                d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                                ></path>
                            </svg>
                        </button>
                        <Link to="/" className="flex items-center gap-2">
                            <img src={logo} className="h-9 w-9" alt="Logo" />
                            <span className="self-center text-2xl font-bold whitespace-nowrap">Li.</span>
                        </Link>
                    </div>

                    <div className="flex items-center">
                        <Dropdown menu={{ items }} trigger={['click']}>
                            <a onClick={(e) => e.preventDefault()}>
                                <Space className="text-sm rounded-full focus:ring-4 focus:ring-gray-300 flex items-center gap-2 py-1.5 px-3 border border-gray-300">
                                <img
                                    className="w-8 h-8 rounded-full"
                                    src={user?.profileImage || "https://flowbite.com/docs/images/people/profile-picture-5.jpg"}
                                    alt="Admin photo"
                                />
                                <span>{user?.name || "User"}</span>
                                <DownOutlined />
                                </Space>
                            </a>
                        </Dropdown>
                    </div>
                </div>
            </nav>

            <aside
                ref={sidebarRef}
                id="logo-sidebar"
                className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform ${isSidebar ? "translate-x-0" : "-translate-x-full"} bg-white border-r border-gray-200 sm:translate-x-0`}
            >
                <div className="h-full px-3 pb-4 overflow-y-auto bg-white">
                    <ul className="space-y-2 font-medium">
                        {sidebar.map((e, i) => (
                            <li
                                key={i}
                                className={location.pathname === e.href ? "active text-blue-600 bg-blue-50 bg-opacity-10 p-1 rounded-lg" : "text-gray-500 hover:text-primary-purple"}
                            >
                                <Link to={e.href} className="flex items-center p-2 rounded-lg">
                                    <e.Icons className="text-xl" />
                                    <span className="ms-3">{e.title}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            <main className="p-4 sm:ml-64 mt-16">{children}</main>
            <ForgotPassword open={open} setOpen={setOpen}/>
        </div>
    );
}

export default LayoutAdmin;