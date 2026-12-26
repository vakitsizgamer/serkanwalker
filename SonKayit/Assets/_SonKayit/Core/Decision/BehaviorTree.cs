using System;

namespace SonKayit.Core
{
    public enum BtStatus { Running, Success, Failure }

    /// <summary>Minimal behaviour tree used to carry out a chosen action step by step (walk, then turn, then act).</summary>
    public abstract class BtNode
    {
        public abstract BtStatus Tick(float dt);
        public virtual void Reset() { }
    }

    public sealed class BtAction : BtNode
    {
        private readonly Func<float, BtStatus> _run;
        public BtAction(Func<float, BtStatus> run) => _run = run;
        public override BtStatus Tick(float dt) => _run(dt);
    }

    public sealed class BtSequence : BtNode
    {
        private readonly BtNode[] _children;
        private int _index;
        public BtSequence(params BtNode[] children) => _children = children;

        public override BtStatus Tick(float dt)
        {
            while (_index < _children.Length)
            {
                BtStatus s = _children[_index].Tick(dt);
                if (s == BtStatus.Running) return s;
                if (s == BtStatus.Failure) { Reset(); return s; }
                _index++;
            }
            Reset();
            return BtStatus.Success;
        }

        public override void Reset()
        {
            _index = 0;
            foreach (BtNode c in _children) c.Reset();
        }
    }

    public sealed class BtSelector : BtNode
    {
        private readonly BtNode[] _children;
        private int _index;
        public BtSelector(params BtNode[] children) => _children = children;

        public override BtStatus Tick(float dt)
        {
            while (_index < _children.Length)
            {
                BtStatus s = _children[_index].Tick(dt);
                if (s == BtStatus.Running) return s;
                if (s == BtStatus.Success) { Reset(); return s; }
                _index++;
            }
            Reset();
            return BtStatus.Failure;
        }

        public override void Reset()
        {
            _index = 0;
            foreach (BtNode c in _children) c.Reset();
        }
    }

    public sealed class BtWait : BtNode
    {
        private readonly float _seconds;
        private float _left;
        public BtWait(float seconds) => _left = _seconds = seconds;
        public override BtStatus Tick(float dt) => (_left -= dt) > 0f ? BtStatus.Running : BtStatus.Success;
        public override void Reset() => _left = _seconds;
    }

    /// <summary>Fails the child if it takes too long, so a blocked path can never freeze a character.</summary>
    public sealed class BtTimeout : BtNode
    {
        private readonly BtNode _child;
        private readonly float _seconds;
        private float _left;
        public BtTimeout(float seconds, BtNode child) { _left = _seconds = seconds; _child = child; }

        public override BtStatus Tick(float dt)
        {
            _left -= dt;
            BtStatus s = _child.Tick(dt);
            if (s == BtStatus.Running && _left <= 0f) { Reset(); return BtStatus.Failure; }
            if (s != BtStatus.Running) Reset();
            return s;
        }

        public override void Reset() { _left = _seconds; _child.Reset(); }
    }
}
