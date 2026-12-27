// Slim sample bar above the header, so every visitor knows this is a
// sample website and can see the other samples. Not sticky: it scrolls
// away and the header takes over. One line even on a 360px phone.
export default function SampleBar() {
  return (
    <div className="bg-red text-offwhite">
      <a
        href="https://www.zeewebstudio.com/samples"
        className="mx-auto block max-w-7xl whitespace-nowrap px-4 py-2 text-center text-[13px] font-semibold leading-5 tracking-wide transition-colors hover:bg-red-dim sm:text-sm"
      >
        Sample website by{" "}
        <span className="underline decoration-offwhite/70 underline-offset-4">
          Zee Web Studio
        </span>
      </a>
    </div>
  );
}
