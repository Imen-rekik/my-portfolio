type SectionHeadingProps = {
  title: string;
  description: string;
};

const SectionHeading = ({ title, description }: SectionHeadingProps) => (
  <div className="mb-14 text-center">
    <h2 className="relative inline-block text-4xl font-bold md:text-5xl">
      <span className="bg-gradient-primary bg-clip-text text-transparent">{title}</span>
      <span
        aria-hidden="true"
        className="absolute -bottom-3 left-1/2 h-1 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
      />
    </h2>
    <p className="mx-auto mt-7 max-w-2xl text-muted-foreground">{description}</p>
  </div>
);

export default SectionHeading;
