import { get_encoding } from "tiktoken";

const encoderForGpt2 = get_encoding("gpt2");

const encode = encoderForGpt2.encode("Hello, I am developer");

console.log(encode);

const decoder = encoderForGpt2.decode(encode);

console.log(new TextDecoder().decode(decoder));
