export default function ContactButton() {
  return (
    <button
      className="rounded-full px-10 py-4 sm:px-14 sm:py-5 md:px-16 md:py-6 text-sm sm:text-base md:text-lg text-white font-medium uppercase tracking-widest cursor-pointer"
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </button>
  )
}
