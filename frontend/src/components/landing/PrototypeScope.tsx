const scope = [
  "Smart contract credential registry",
  "Issuer dashboard flow",
  "Public verifier page",
  "QR proof lookup",
];

export default function PrototypeScope() {
  return (
    <section className="border-b border-[#151515]/10 bg-[#FFFEFA]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid gap-4 md:grid-cols-[220px_1fr] md:items-center">
          <p className="text-base font-medium text-[#151515]">Platform features</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {scope.map((item) => (
              <div key={item} className="border-l border-[#151515]/18 pl-3 text-base text-[#4B4A45]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
