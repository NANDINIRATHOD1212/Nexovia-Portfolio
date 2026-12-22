import { AppWindow, ArrowRight, Blocks, Bot, BrainCircuit, Calendar, Cloud, Plane } from "lucide-react";
import { DialogButton } from "@/components/ui/DialogButton";
import { OrbitCanvas } from "@/components/ui/OrbitCanvas";

export function Hero() {
  return (
    <section id="home" className="band">
      <OrbitCanvas variant="hero" />
      <div>
        <h1>
          <span>We build the</span> <span>software your</span>{" "}
          <span className="text-brand">business runs on.</span>
        </h1>
        <p className="lead">
          Nexovia designs and develops websites, mobile apps, AI agents and custom software for startups and
          growing businesses. Launch a new product, fix one that is slow or outdated, or automate work your
          team still does by hand.
        </p>
        <div className="button-row">
          <a className="btn btn-primary" href="#contact">
            Start a project <ArrowRight className="icon" aria-hidden />
          </a>
          <a className="btn btn-secondary" href="#services">
            Explore our services
          </a>
          <DialogButton dialog="meet" className="text-link">
            <Calendar className="icon" aria-hidden />
            Book a meeting
          </DialogButton>
        </div>
        <ul className="hero-highlights">
          <li>
            <AppWindow className="icon" aria-hidden />
            Web and app development
          </li>
          <li>
            <BrainCircuit className="icon" aria-hidden />
            Generative and agentic AI
          </li>
          <li>
            <Blocks className="icon" aria-hidden />
            Custom software
          </li>
          <li>
            <Plane className="icon" aria-hidden />
            Remote-first, worldwide
          </li>
        </ul>
      </div>
      <div className="stage" id="stage" aria-hidden="true">
        <div className="float-card float-agent">
          <p className="float-title">
            <Bot className="icon" aria-hidden />
            Support agent
          </p>
          <ul>
            <li className="is-done">
              <i></i>Read the ticket
            </li>
            <li className="is-done">
              <i></i>Look up the order
            </li>
            <li className="is-running">
              <i></i>Draft a reply
            </li>
          </ul>
        </div>
        <div className="float-card float-code">
          <i>export</i>{" "}
          <b>
            <span className="code-keyword">function</span>
          </b>{" "}
          App() {"{"}
          <br />
          &nbsp; <i>return</i> &lt;<b>Store</b>
          <span className="code-extra">
            <br />
            &nbsp;&nbsp;&nbsp; region=<i>&quot;any&quot;</i>
            <br />
            &nbsp;&nbsp;&nbsp; checkout
          </span>{" "}
          /&gt;
          <br />
          {"}"}
        </div>
        <div className="float-card float-deploy">
          <p className="float-title">
            <Cloud className="icon" aria-hidden />
            Deploying to cloud
          </p>
          <p>
            <span>API</span>
          </p>
          <u></u>
          <p>
            <span>Web app</span>
          </p>
          <u className="is-delayed"></u>
        </div>
        <div className="float-card float-phone">
          <p className="float-title" style={{ margin: 0 }}>
            Your app
          </p>
          <s></s>
          <s></s>
          <s></s>
          <em>Order</em>
        </div>
      </div>
    </section>
  );
}
