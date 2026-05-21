export default function Footer() {
  return (
    <footer className="border-t border-[#151515]/10 bg-[#F7F5F0]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-[#62605A] sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-[#151515]">VeriChain Nexus</p>
          <p className="mt-1">Decentralized credential verification platform.</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href="#overview" className="hover:text-[#151515]">Overview</a>
          <a href="#workflow" className="hover:text-[#151515]">Workflow</a>
          <a href="#demo" className="hover:text-[#151515]">Demo</a>
          <a href="https://github.com/verichain" className="hover:text-[#151515]">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
