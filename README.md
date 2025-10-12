# README

## About

This is a multi-platform program to generate .eng file for applications like [Open Rocket](https://openrocket.info/).
It's written using Go + Wails + React, feel free to contribute or fork

## Downloads

| Platform                       | Download                                                                                                              |
|--------------------------------|-----------------------------------------------------------------------------------------------------------------------|
| 🪟 Windows (x64)               | [Download](https://github.com/novichkovv/rocket_helper/releases/latest/download/Rocket.Engine.File.Generator.zip)     |
| 🍏 macOS (Apple Silicon/Intel) | [Download](https://github.com/novichkovv/rocket_helper/releases/latest/download/Rocket.Engine.File.Generator.app.zip) |


## Usage

To generate an .eng file, you need a CSV file with your engine torque data with two columns: time in S and torque in N, comma separated.

Fill in the form with engine details and upload CSV file. Then you can download the .eng file and upload it to Open Rocket

## Live Development

To run in live development mode, run `wails dev` in the project directory. This will run a Vite development
server that will provide very fast hot reload of your frontend changes. If you want to develop in a browser
and have access to your Go methods, there is also a dev server that runs on http://localhost:34115. Connect
to this in your browser, and you can call your Go code from devtools.

## Building
You can build it yourself on your computer

To build a redistributable, production mode package, use `wails build`.

