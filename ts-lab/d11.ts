function label(id: number, title: string) {
  return `R-${id} · ${title.trim()}`;
}

console.log(label(101, ' Printer offline '));
