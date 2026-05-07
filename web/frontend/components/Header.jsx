import React from 'react';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import BarChartIcon from '@mui/icons-material/BarChart';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import { NavLink } from 'react-router-dom';
import { Card, Page} from "@shopify/polaris";

export function Header() {
  return (
    <>
      <Page><Card sectioned>
        <ul>
          <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}><HomeIcon /></NavLink></li>
          <li><NavLink to="./MyChart" className={({ isActive }) => isActive ? "active" : ""}><BarChartIcon /></NavLink></li>
          <li><NavLink to="./About" className={({ isActive }) => isActive ? "active" : ""}><InfoIcon /></NavLink></li>
          <li><NavLink to="./Product" className={({ isActive }) => isActive ? "active" : ""}><ProductionQuantityLimitsIcon /></NavLink></li>
          <li><NavLink to="./Contact" className={({ isActive }) => isActive ? "active" : ""}><ContactPageIcon /></NavLink></li>
        </ul>
      </Card></Page>
    </>
  )
}