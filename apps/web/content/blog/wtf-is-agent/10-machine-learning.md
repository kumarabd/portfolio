---
title: Machine learning is fitting a curve
summary: Instead of writing rules, you show a program examples and let it find the rules. Training, inference and overfitting in one small example.
verdict: Machine learning finds rules from examples by nudging parameters to shrink the error. Only data the model has never seen counts.
date: 2026-11-16
---

Traditional programming goes: *rules + data → answers*. Machine learning flips it: *data + answers → rules*. You provide examples with the right answers attached, and a training procedure works out the rules.

## Why rules fail

Writing the rules by hand is the hard part. A spam filter has a thousand edge cases; an image classifier cannot be expressed as a list of conditions. The alternative is to show the program enough examples that it can find the boundary itself, and then trust it only where it can be checked.

| Step | What happens |
|---|---|
| 1. Predict | Use the current parameters on the examples |
| 2. Measure | Compare with the right answers: the error, or loss |
| 3. Nudge | Move each parameter a little to shrink the error (gradient descent) |
| 4. Repeat | Until the error stops falling, then test on unseen data |

## The smallest example

Suppose you want to predict a house's price from its size. You have a few past sales. The "rule" you are after is a line, `price = w × size + b`, and learning means finding good values for `w` and `b`.

Start with both at zero. On each pass, predict every price, measure the error, and nudge `w` and `b` a little in the direction that shrinks it. After enough passes on a small set of house sales, a line with a slope near 280 and an offset near 18 fits: a 100 m² house comes out around 298.

That loop is the core of nearly all machine learning:

1. **Predict** with the current parameters.
2. Measure the **error**, which is also called the loss.
3. Work out which way to nudge each parameter to reduce it. This step is *gradient descent*.
4. Repeat.

A neural network does exactly this, with millions or billions of parameters instead of two.

## Training and inference

- **Training** is the expensive part: adjusting the parameters using lots of examples. It happens once, or occasionally.
- **Inference** is using the finished model to make predictions on new inputs. It happens constantly.

These have very different costs and hardware needs, which is why people talk about them separately.

## Overfitting

A model with enough parameters can memorise its training examples perfectly and still be useless on new ones, the way a student can memorise past exam answers without understanding the subject. This is **overfitting**.

The standard defence is simple: hold some data back, never train on it, and check the model on it afterwards. Performance on data the model has never seen is the only number that counts.

## What to take away

**Machine learning is statistics with a lot of compute attached.** It finds patterns that were present in its training data. It is as good as those examples and as fair as they were, and it will confidently apply a pattern where the pattern does not hold. Keep that in mind and everything built on top of it will make sense.
