import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links = [
{ name: 'Главная', path: '/' },
{ name: 'О себе', path: '/about' },
{ name: 'Работы', path: '/works' },
{ name: 'Прайс', path: '/pricing' },
{ name: 'Контакты', path: '/contact' },
];
export const Navbar = () => {
const location = useLocation();
const [isOpen, setIsOpen] = useState(false);
useEffect(() => {
setIsOpen(false);
}, [location.pathname]);
useEffect(() => {
document.body.style.overflow = isOpen ? 'hidden' : '';
return () => {
document.body.style.overflow = '';
};
}, [isOpen]);
return (
);
};
