interface ReadPort { all(): readonly string[] }
class Memory implements ReadPort {
  #ids = ['R-101','R-102'];
  all() { return [...this.#ids]; }
}
function count(port: ReadPort) { return port.all().length; }
console.log(count(new Memory()), count({all: () => []}));
