import { HiOutlineUsers } from "react-icons/hi2";
import { MdOutlineDesignServices } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";

export const sidebar = [
  {
    title: "Summary",
    href: "/",
    Icons: MdOutlineDesignServices,
  },
  {
    title: "Customer",
    href: "/customer",
    Icons: HiOutlineUsers,
  },
  {
    title: "Transaction",
    href: "/transaction",
    Icons: IoDocumentTextOutline,
  },
];
