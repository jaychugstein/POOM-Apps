# Jay Chugstein's POOM apps

<p align="center">
  <img src="images/header.png" alt="Jay Chugstein's POOM apps">
</p>

<p align="center">
  <a href="https://jaychugstein.github.io/POOM-Apps/"><img src="images/install.png" alt="Install on your POOM" width="200"></a>
</p>

Plug in your [POOM](https://github.com/The-POOM/the_poom), pick an app, click **Install**. No downloads and no SD card.

| | |
| --- | --- |
| [![I'M LOSING MY MARBLES](images/IM-LOSING-MY-MARBLES.png)](https://jaychugstein.github.io/POOM-Apps/#Marbles) | [![MAGIC POOM](images/MAGIC-POOM.png)](https://jaychugstein.github.io/POOM-Apps/#MagicPoom) |
| **[I'M LOSING MY MARBLES](https://github.com/jaychugstein/IM-LOSING-MY-MARBLES)** Tilt the board, roll the marble home, and stay out of the holes. | **[MAGIC POOM](https://github.com/jaychugstein/MAGIC-POOM)** Ask it a question, then shake it. It already knows. |
| [![POOM BOX](images/POOM-BOX.png)](https://jaychugstein.github.io/POOM-Apps/#PoomBox) | [![BEACON Buddies](images/BEACON-Buddies.png)](https://jaychugstein.github.io/POOM-Apps/#BeaconBuddies) |
| **[POOM BOX](https://github.com/jaychugstein/POOM-BOX)** A party buddy who feels the bass and dances to it. | **[BEACON Buddies](https://github.com/jaychugstein/BEACON-Buddies)** Creatures made from the wireless signals around you. |
| [![PolterPoom](images/PolterPoom.png)](https://jaychugstein.github.io/POOM-Apps/#PolterPoom) | |
| **[PolterPoom](https://github.com/jaychugstein/PolterPoom)** Leave it in a dark room and let it hunt for ghosts. | |

## How to install

1. Open **[the install page](https://jaychugstein.github.io/POOM-Apps/)** in **Chrome or Edge** on a computer.
2. Switch your POOM off and plug it in, using its right-side port. Hold **A** while you switch it on.
3. Click **Install**, and pick **USB JTAG/serial debug unit**.
4. Switch the POOM off and on. Your app starts.

To open it again later: **THE GAMER**, then **GAME SLOT**, then **PLAY CURRENT GAME**.

Your POOM needs firmware 1.0.19 or newer. The game slot holds one app at a time, so come back here to swap. Your progress in each app is kept.

## Is it safe?

It only writes to the POOM's game slot, and to the note that tells the POOM what to start next. Your firmware, settings and saves aren't touched. It checks that it's really talking to a POOM first, and checks the app after copying it.

## No computer nearby?

Download an app from the [`apps`](apps) folder to your phone. On the POOM, open **THE ZEN**, then **POOM WEB**, and send it to the `apps` folder on the SD card. Then open **THE GAMER**, **GAME SLOT**, **LOAD NEW BIN**.

## For tinkerers

`build` has the small project that turns each app into a single file for the game slot. Each app's own code is in its own repo. `install.js` is the installer.

## Licence

MIT. See [LICENSE](LICENSE), and [CREDITS.md](CREDITS.md) for the work this is built on. Not an official POOM page.
