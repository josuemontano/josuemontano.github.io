const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

export function formatPostCount(count: number): string {
  return `${count} ${count === 1 ? "post" : "posts"}`;
}

export function formatIssueNumber(position: number): string {
  return `No. ${String(position).padStart(2, "0")}`;
}
