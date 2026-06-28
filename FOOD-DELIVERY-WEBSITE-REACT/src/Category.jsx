import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { LiaPastafarianismSolid } from "react-icons/lia";
import { SiDiscourse } from "react-icons/si";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburger } from "react-icons/pi";
 const Categories = [
  {
    id: 1,
    name: "All",
    Image: <TiThSmall className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 2,
    name: "breakfast",
    Image: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 3,
    name: "soups",
    Image: <LuSoup className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 4,
    name: "pasta",
    Image: <LiaPastafarianismSolid  className="w-[60px] h-[60px] text-green-600"/>,
  },
  {
    id: 5,
    name: "main_course",
    Image: <SiDiscourse className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 6,
    name: "pizza",
    Image: <GiFullPizza className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 7,
    name: "burger",
    Image: <PiHamburger className="w-[60px] h-[60px] text-green-600" />,
  },
];


export default Categories