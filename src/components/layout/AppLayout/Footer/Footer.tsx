import React from 'react';
import { FaGithub, FaLinkedinIn, FaItchIo, FaEnvelope } from 'react-icons/fa';

import { LinkButton } from "@/components/ui/Button";
import styles from "./Footer.module.scss";

import { appConstants } from "@/lib/constants";

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <p>© 2026 Hugo Kat. All rights reserved.</p>
      <div>
        <LinkButton href={appConstants.socialUrls.github} icon={<FaGithub />} />
        <LinkButton href={appConstants.socialUrls.linkedin} icon={<FaLinkedinIn />} />
        <LinkButton href={appConstants.socialUrls.itchio} icon={<FaItchIo />} />
        {/*<LinkButton href={`mailto:${appConstants.socialUrls.emailAddress}`} icon={<FaEnvelope />} />*/}
      </div>
    </footer>
  );
};