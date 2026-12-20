extends Node3D
## Assign an imported GLB as clip and call cast() from your own controller.
@export var clip: PackedScene

func cast() -> Node3D:
    var effect := clip.instantiate() as Node3D
    add_child(effect)
    var player := effect.find_children("*", "AnimationPlayer", true, false).front() as AnimationPlayer
    if player == null or player.get_animation_list().is_empty():
        effect.queue_free()
        push_error("Missing animation")
        return null
    player.animation_finished.connect(func(_animation): effect.queue_free(), CONNECT_ONE_SHOT)
    player.play(player.get_animation_list()[0])
    return effect

