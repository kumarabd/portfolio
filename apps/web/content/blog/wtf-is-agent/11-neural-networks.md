---
title: Neural networks are lots of tiny dials
summary: A neuron is a weighted sum plus a bend. Stack millions of them and you have a network, and a reason GPUs matter.
verdict: A neural network is stacked weighted sums with a bend, trained by gradient descent. It is matrix multiplication, which is why GPUs matter.
date: 2026-11-16
---

The line from the last post has two parameters and can only ever be a straight line. Real problems are not straight lines. Neural networks are a way to get flexible, curvy functions out of the same fit-by-nudging recipe.

## Why a line is not enough

A linear model cannot separate a photo of a cat from one of a dog, because no straight boundary in pixel space does the job. The fix is to compose many simple units, each making a small decision, into a function that can bend as much as the data requires.

## The machine

| Piece | What it does |
|---|---|
| Neuron | A weighted sum of its inputs, then a bend (ReLU) |
| Layer | Many neurons reading the same inputs: one matrix multiplication |
| Network | Layers chained; "deep" means many |
| Training | Backpropagation tells every weight how to change |
| Hardware | All of it is matrix maths, which is what GPUs do best |

A neuron does two things: multiply each input by a weight and add them up, then pass the sum through a simple non-linear function, such as "output zero if negative, otherwise leave it alone". That bend is the important part. Without it, stacking layers of weighted sums would collapse into one big weighted sum, which is still just a straight line in disguise. With it, each layer can build something the previous one could not.

The weights are the dials. Training is gradient descent from the previous post, at scale: show the network an example, compare its output to the right answer, and use **backpropagation** to work out how much each of the millions of weights contributed to the error. Then nudge them all slightly. Repeat over billions of examples.

Neurons are arranged in layers, and the roles emerge rather than being programmed. In an image model the early layers tend to respond to simple things like edges, later ones to shapes, and later still to whole objects. Nobody writes those roles in; they emerge because they help reduce the error.

## Why this is a hardware story

Look at what a layer actually computes: many neurons, each a weighted sum of the same inputs. Written together, that is a **matrix multiplication**. A neural network is, computationally, a long chain of enormous matrix multiplications plus cheap bends in between.

Matrix multiplication is exactly the job graphics processors are good at: the same simple operation applied to huge numbers of values in parallel. That match is why GPUs, built to render games, became the engine of modern AI. It is also why memory bandwidth and capacity decide so much about what a given GPU can run. The [Benchmarks with RTX 3080](/blog/benchmarks-rtx-3080) series measures that directly.

## What to take away

**A neural network is stacked weighted sums with a bend, trained by nudging the weights.** It is matrix multiplication, which is why the hardware story of AI is a GPU story. Next: what happens when you point this machinery at text.
