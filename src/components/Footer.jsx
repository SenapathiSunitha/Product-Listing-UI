import React from 'react';
import { FaFacebookF, FaTwitter } from 'react-icons/fa';
import { FaCcVisa, FaCcPaypal, FaCcMastercard } from 'react-icons/fa';
import { SiWesternunion } from 'react-icons/si';

const FooterLink = ({ href, children }) => (
  <li><a href={href} className="hover:text-primary transition-colors">{children}</a></li>
);

export default function Footer() {
  return (
    <footer className="mt-12 pt-12 border-t" style={{background: '#BCDDFE'}}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-6 rounded-lg flex items-center justify-center" style={{backgroundColor: '#40BFFF'}}>
                <div className="w-3 h-3 bg-white transform rotate-45 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#40BFFF'}}></div>
                </div>
              </div>
              <h2 className="text-2xl font-bold" style={{color: '#22262A'}}>E-Comm</h2>
            </div>
            <p className="mt-4 text-sm" style={{color: '#22262A'}}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
          </div>
          <div>
            <h3 className="font-bold" style={{color: '#22262A'}}>Follow Us</h3>
            <p className="mt-4 text-sm" style={{color: '#22262A'}}>Since the 1500s, when an unknown printer took a galley of type and scrambled.</p>
            <div className="flex gap-6 mt-4">
              <a href="#" aria-label="Facebook" className="hover:opacity-80"><FaFacebookF size={20} style={{color: '#385C8E'}} /></a>
              <a href="#" aria-label="Twitter" className="hover:opacity-80"><FaTwitter size={20} style={{color: '#03A9F4'}} /></a>
            </div>
          </div>
          <div></div>
          <div>
            <h3 className="font-bold" style={{color: '#22262A'}}>Contact Us</h3>
            <p className="mt-4 text-sm" style={{color: '#22262A'}}>
              E-Comm, 4578 Marmora Road, Glasgow D04 89GR
            </p>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
          <div>
            <h3 className="font-bold" style={{color: '#22262A'}}>Information</h3>
            <ul className="mt-4 space-y-3 text-sm" style={{color: '#22262A'}}>
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Information</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms & Conditions</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="font-bold" style={{color: '#22262A'}}>Service</h3>
            <ul className="mt-4 space-y-3 text-sm" style={{color: '#22262A'}}>
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Information</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms & Conditions</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="font-bold" style={{color: '#22262A'}}>My Account</h3>
            <ul className="mt-4 space-y-3 text-sm" style={{color: '#22262A'}}>
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Information</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms & Conditions</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="font-bold" style={{color: '#22262A'}}>Our Offers</h3>
            <ul className="mt-4 space-y-3 text-sm" style={{color: '#22262A'}}>
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Information</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms & Conditions</FooterLink>
            </ul>
          </div>
        </div>

        {/* Copyright and Payment */}
        <div className="mt-6 pt-6 border-t flex flex-col sm:flex-row justify-between items-center text-sm text-neutral">
          <p className="mb-2 sm:mb-0" style={{color: '#C1C8CE'}}>© 2025 E-Comm - All Rights Reserved</p>
          <div className="flex gap-4 text-3xl items-center">
            <div className="px-1 py-1 rounded font-bold text-center leading-none" style={{background: '#353A40', color: '#ECD345', fontSize: '7px'}}>
              Western<br/>Union
            </div>
            <svg className="text-3xl" width="1em" height="5em" viewBox="0 0 48 30">
              <rect width="48" height="30" rx="4" fill="#5870BE"/>
              <circle cx="18" cy="15" r="8" fill="#E63737"/>
              <circle cx="30" cy="15" r="8" fill="#FFAF38"/>
            </svg>
            <FaCcPaypal style={{color: '#003087'}} />
            <FaCcVisa style={{color: '#1A1F71'}} />
          </div>
        </div>
      </div>
    </footer>
  );
}