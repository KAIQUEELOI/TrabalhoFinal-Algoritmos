import { describe, it, expect } from "vitest";
import { Tarefa } from "../domain/Tarefa";

describe("Classe Tarefa", () => {
  it("deve criar uma tarefa com id e título", () => {
    const tarefa = new Tarefa(1, "Estudar React");

    expect(tarefa.id).toBe(1);
    expect(tarefa.titulo).toBe("Estudar React");
  });
});
