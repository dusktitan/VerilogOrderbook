export const weeklyLogs = [
    {
        week: 1,
        dateRange: "Oct 2 - Oct 8, 2025",
        title: "Project Setup & Architecture Planning",
        objectives: [
            "Define high-level architecture for the matching engine.",
            "Select FPGA development board and toolchain.",
            "Set up project repository and documentation."
        ],
        workCompleted: "Researched various Limit Order Book (LOB) implementations. Decided on a hybrid hardware-software approach where the matching engine resides on the FPGA for low latency, while order management runs on a softcore CPU. Initialized the Git repository and set up the LaTeX template for the final report.",
        technicalDetails: "Evaluated Intel Quartus Prime vs Xilinx Vivado. Chosen Xilinx Vivado due to better SystemVerilog support for the target board (Digilent Nexys A7). Drafted a block diagram showing the Order Parser, Matching Engine, and PCIe Interface.",
        challenges: "Understanding the specific timing constraints of the PCIe interface was challenging. The documentation is dense.",
        reflections: "Focusing on the data path first seems crucial. Latency will be the main KPI.",
        nextSteps: "Implement a basic FIFO queue in Verilog and simulate it.",
        tags: ["Architecture", "Planning", "Vivado"]
    },
    {
        week: 2,
        dateRange: "Oct 9 - Oct 15, 2025",
        title: "Basic Matching Logic Simulation",
        objectives: [
            "Implement basic order matching logic in Verilog.",
            "Create a testbench to verify functionality."
        ],
        workCompleted: "Wrote SystemVerilog modules for a simplified matching engine. It supports Limit orders only. Created a testbench that feeds random orders and checks if they match correctly.",
        technicalDetails: "Used 3 packed arrays to represent the order book (Ids, Prices, Quantities). Implemented a state machine with IDLE, CHECK_MATCH, EXECUTE, and UART_TX states.",
        challenges: "Handling partial fills was trickier than expected. Debugging race conditions in the simulation.",
        reflections: "Simulation is slow. Need to look into Verilator for faster regression testing.",
        nextSteps: "Add support for Market orders and cancel requests.",
        tags: ["Verilog", "Simulation", "RTL"]
    }
];

export const meetings = [
    {
        date: "Oct 6, 2025",
        points: [
            "Project scope definition",
            "Feasibility of targeted latency (<1us)",
            "Resource estimation"
        ],
        feedback: "Supervisor agreed with the scope but warned about the complexity of the PCIe driver. Suggested starting with UART for initial testing.",
        actions: "Revise block diagram to include UART fallback. Research PCIe IP cores."
    },
    {
        date: "Oct 20, 2025",
        points: [
            "Review of Week 1 & 2 progress",
            "Discussion on Order Book data structures"
        ],
        feedback: " ADVISED to look into binary heap structures for the order book to improve insertion/deletion time complexity.",
        actions: "Read paper on 'High-Frequency Trading on FPGAs'."
    }
];

export const galleryImages = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
        alt: "System Architecture Block Diagram",
        caption: "High-level System Architecture"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
        alt: "Vivado Simulation Waveform",
        caption: "Order Matching Logic Simulation Waveform"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
        alt: "FPGA Development Board",
        caption: "Target Hardware: Digilent Nexys A7"
    }
];
