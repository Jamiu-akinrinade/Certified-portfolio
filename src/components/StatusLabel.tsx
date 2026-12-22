type StatusLabelProps = {
  children: string;
};

export default function StatusLabel({ children }: StatusLabelProps) {
  return <span className="status-label">{children}</span>;
}
