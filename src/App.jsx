import React from 'react';
import './App.css';

const workingOn = [
  {
    name: 'Mesh LLM',
    href: 'https://github.com/Mesh-LLM/mesh-llm',
  },
  {
    name: 'Spellbreak',
    href: 'https://spellbreak.ai/',
  },
  {
    name: 'Mutinynet',
    href: 'https://mutinynet.com/',
  },
];

const usedToWorkOn = [
  {
    name: 'LDK Server',
    href: 'https://github.com/lightningdevkit/ldk-server',
  },
  {
    name: 'Taproot Wizards',
    href: 'https://taprootwizards.com/',
  },
  {
    name: 'Mutiny Wallet',
    href: 'https://github.com/MutinyWallet/mutiny-node',
  },
  {
    name: 'Vortex',
    href: 'https://github.com/ln-vortex/ln-vortex',
  },
  {
    name: 'The Bitcoin Company',
    href: 'https://www.thebitcoincompany.com',
  },
  {
    name: 'bitcoin-s',
    href: 'https://github.com/bitcoin-s/bitcoin-s',
  },
];

function TwitterIcon() {
  return (
    <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.95 4.57a10 10 0 0 1-2.82.78 4.96 4.96 0 0 0 2.16-2.72c-.95.55-2 .96-3.13 1.18a4.92 4.92 0 0 0-8.38 4.48A13.94 13.94 0 0 1 1.64 3.16a4.82 4.82 0 0 0-.67 2.48c0 1.71.87 3.21 2.19 4.1a4.9 4.9 0 0 1-2.23-.62v.06a4.92 4.92 0 0 0 3.95 4.83 5 5 0 0 1-2.21.08 4.94 4.94 0 0 0 4.6 3.42 9.87 9.87 0 0 1-6.1 2.1c-.39 0-.78-.02-1.17-.06a14 14 0 0 0 7.56 2.21c9.05 0 14-7.5 14-13.99l-.01-.63A9.94 9.94 0 0 0 24 4.59z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
    </svg>
  );
}

function HuggingFaceIcon() {
  return (
    <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.9 2 2.8 6 2.8 11c0 1.4.3 2.7.9 3.9-.4.3-.7.8-.7 1.4 0 .6.2 1.1.5 1.5l1.2 1.5c.6.8 1.6 1.3 2.7 1.3h1.3c.7 0 1.3-.3 1.7-.9.5.2 1.1.3 1.6.3s1.1-.1 1.6-.3c.4.6 1 .9 1.7.9h1.3c1.1 0 2.1-.5 2.7-1.3l1.2-1.5c.3-.4.5-.9.5-1.5 0-.6-.3-1.1-.7-1.4.6-1.2.9-2.5.9-3.9 0-5-4.1-9-9.2-9zm-3.2 7.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm6.4 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm-6.7 4.4c.5-.2 1.1 0 1.4.5.5.8 1.3 1.2 2.1 1.2s1.6-.4 2.1-1.2c.3-.5.9-.7 1.4-.5.5.3.7.9.4 1.4-.9 1.4-2.3 2.2-3.9 2.2s-3-.8-3.9-2.2c-.3-.5-.1-1.1.4-1.4zM6.4 15.6c-.4-.3-.9-.2-1.2.2-.2.3-.2.8.1 1.1l1.2 1.5c.3.4.8.6 1.3.6h.8c.5 0 .9-.4.9-.9s-.4-.9-.9-.9h-.5l-.9-1.1c-.2-.2-.5-.4-.8-.5zm11.2 0c-.3.1-.6.3-.8.5l-.9 1.1h-.5c-.5 0-.9.4-.9.9s.4.9.9.9h.8c.5 0 1-.2 1.3-.6l1.2-1.5c.3-.3.3-.8.1-1.1-.3-.4-.8-.5-1.2-.2z"
      />
    </svg>
  );
}

const socials = [
  {
    label: 'Twitter',
    href: 'https://x.com/benthecarman',
    Icon: TwitterIcon,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/benthecarman',
    Icon: GitHubIcon,
  },
  {
    label: 'Hugging Face',
    href: 'https://huggingface.co/benthecarman',
    Icon: HuggingFaceIcon,
  },
];

function ProjectList({ id, title, items }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <a
              className="row"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function App() {
  return (
    <div className="page">
      <header className="identity">
        <div className="profile">
          <img
            className="avatar"
            src="/images/me-bear.png"
            alt="Ben Carman"
            width="64"
            height="64"
          />
          <h1>Ben Carman</h1>
        </div>
        <nav aria-label="Links">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              className="social-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon />
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </header>

      <ProjectList id="working" title="Working on" items={workingOn} />
      <ProjectList id="past" title="Used to work on" items={usedToWorkOn} />
    </div>
  );
}

export default App;
