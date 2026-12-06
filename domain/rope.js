export function nextRope(rope, left, right, inertia) {
  const speed = rope.speed * inertia + right - left;
  return { position: rope.position + speed, speed };
}
