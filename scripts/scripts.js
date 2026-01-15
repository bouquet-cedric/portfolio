function reply(id) {
  const div = document.getElementById(id);

  const classToChangeReplied = div.classList.contains("replied")
    ? { toRemove: "replied", toAdd: "deplied" }
    : { toRemove: "deplied", toAdd: "replied" };

  div.classList.add(classToChangeReplied.toAdd);
  div.classList.remove(classToChangeReplied.toRemove);
}
