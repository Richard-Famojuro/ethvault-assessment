import { StaticImageData } from "next/image";


export interface NavItem {
  name: string;
  path: string;
  image: StaticImageData; 
}
